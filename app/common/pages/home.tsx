export function loader({ request }: any) {
  return {
    message: "Welcome to WeMake!",
  };
}

export function action({ request }: any) {
  return {};
}

export function meta(args: any) {
  return [
    { title: "WeMake - Home" },
    { name: "description", content: "Welcome to WeMake" },
  ];
}

export default function HomePage({ loaderData, actionData }: any) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center space-y-6 p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to WeMake
        </h1>
        <p className="text-xl text-gray-600 max-w-md mx-auto">
          {loaderData?.message || "Welcome to WeMake!"}
        </p>
        <div className="mt-8">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
