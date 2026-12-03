import ImageKit from "imagekit";

export function isImageKitConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY &&
      process.env.IMAGEKIT_PRIVATE_KEY &&
      process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT
  );
}

export function getImageKitClient(): ImageKit | null {
  if (!isImageKitConfigured()) return null;
  return new ImageKit({
    publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
    urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
  });
}

export async function uploadBase64ToImageKit(
  base64OrDataUrl: string,
  fileName: string,
  folder = "/gauri-corp"
): Promise<{ url: string; fileId: string; isSimulated: boolean }> {
  const ik = getImageKitClient();
  if (!ik) {
    return {
      url: base64OrDataUrl.startsWith("data:") ? base64OrDataUrl : "/logo.png",
      fileId: `sim_${Date.now()}`,
      isSimulated: true,
    };
  }

  const res = await ik.upload({
    file: base64OrDataUrl,
    fileName,
    folder,
  });

  return {
    url: res.url,
    fileId: res.fileId,
    isSimulated: false,
  };
}
