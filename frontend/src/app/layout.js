import UseQuery from "@/app/useQuery"

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <UseQuery>
          {children}
        </UseQuery>
      </body>
    </html>
  );
}
