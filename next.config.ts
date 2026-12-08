import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/Prathamesh_Kunjeer__Resume.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Prathamesh_Kunjeer__Resume.pdf"',
          },
        ],
      },
      {
        source: "/resume.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Prathamesh_Kunjeer__Resume.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
