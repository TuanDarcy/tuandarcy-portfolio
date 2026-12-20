const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const site = process.env.NEXT_PUBLIC_SITE_URL || (domain ? "https://" + domain : undefined);
export const title = "Tuấn Darcy — Full-stack Developer";
export const description =
  "Portfolio của Tuấn Darcy (TuanDarcy), lập trình viên full-stack tại Việt Nam. Khám phá các dự án web, tự động hóa và AI cùng mã nguồn trên GitHub.";
export const email = "sharkblack2k7@gmail.com";
export const socials = {
  GitHub: "https://github.com/TuanDarcy",
  Facebook: "https://www.facebook.com/tuandarcy",
  Instagram: "https://www.instagram.com/tuan.darcy/",
  TikTok: "https://www.tiktok.com/@tuandarcy",
  YouTube: "https://youtube.com/@tuandarcy",
  Telegram: "https://t.me/tuandarcy",
};
export const projects = [
  {
    name: "Holo",
    repo: "holo-cosmic-glow",
    tech: "React · TypeScript",
    summary: "Cửa hàng vật phẩm và tài khoản game với giao diện lấy cảm hứng từ vũ trụ.",
  },
  {
    name: "TopUpFast",
    repo: "topupfast",
    tech: "Python · Discord",
    summary: "Bot Discord tự động ghi nhận giao dịch nạp tiền qua SePay và CoinRemitter.",
  },
  {
    name: "AI Avatar",
    repo: "train-ai-",
    tech: "Python · MediaPipe",
    summary: "Thử nghiệm điều khiển biểu cảm của nhân vật ảo theo chuyển động khuôn mặt từ webcam.",
  },
].map((p) => ({ ...p, url: socials.GitHub + "/" + p.repo }));
