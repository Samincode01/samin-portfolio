import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ||
  "http://localhost:5000";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: NextRequest) {
  try {
    // 1. Verify active Better Auth admin session via backend
    const cookieHeader = request.headers.get("cookie") || "";
    const sessionRes = await fetch(`${API_BASE_URL}/api/auth/get-session`, {
      method: "GET",
      headers: {
        cookie: cookieHeader,
      },
      cache: "no-store",
    });

    if (!sessionRes.ok) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const sessionData = await sessionRes.json().catch(() => null);
    if (!sessionData?.user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: admin session required." },
        { status: 401 },
      );
    }

    // 2. Validate ImgBB API key
    const imgbbKey = process.env.IMGBB_API_KEY;
    if (!imgbbKey) {
      return NextResponse.json(
        { success: false, message: "IMGBB_API_KEY is not configured on the server." },
        { status: 500 },
      );
    }

    // 3. Parse multipart/form-data file
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "No image file provided." },
        { status: 400 },
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { success: false, message: "Only image files are supported." },
        { status: 400 },
      );
    }

    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { success: false, message: "Image exceeds the 10 MB size limit." },
        { status: 400 },
      );
    }

    // 4. Convert to base64 and upload to ImgBB
    const arrayBuffer = await file.arrayBuffer();
    const base64Image = Buffer.from(arrayBuffer).toString("base64");

    const uploadBody = new URLSearchParams();
    uploadBody.append("image", base64Image);
    if (file.name) {
      uploadBody.append("name", file.name.replace(/\.[^/.]+$/, ""));
    }

    const imgbbRes = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(imgbbKey)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: uploadBody.toString(),
      },
    );

    const imgbbJson = await imgbbRes.json().catch(() => null);

    if (!imgbbRes.ok || !imgbbJson?.success || !imgbbJson?.data?.display_url) {
      return NextResponse.json(
        {
          success: false,
          message:
            imgbbJson?.error?.message || "ImgBB upload failed. Please try again.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      url: imgbbJson.data.display_url as string,
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: err instanceof Error ? err.message : "Upload error",
      },
      { status: 500 },
    );
  }
}
