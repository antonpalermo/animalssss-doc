import Image from "next/image";

export default function Home() {
    return (
        <div className="w-full h-screen flex items-center justify-center">
            <div className="text-center space-y-2">
                <h1 className="text-5xl font-bold">Animalssss</h1>
                <p className="font-medium text-gray-500">
                    Collection of sample Animals API
                </p>
                <button className="bg-teal-500 text-white font-medium px-3 py-2 rounded-md mt-5">
                    Read Docs
                </button>
            </div>
        </div>
    );
}
