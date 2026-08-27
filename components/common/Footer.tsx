export default function Footer() {
  return (
    <footer className="mt-20 border-t bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-8 text-center">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} TravelEase. All rights reserved.
        </p>
      </div>
    </footer>
  );
}