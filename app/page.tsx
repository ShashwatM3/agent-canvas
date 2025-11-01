import Image from "next/image";

export default function Home() {
  return (
    <div className="flex items-start p-20 justify-end flex-col h-screen w-screen">
      <div className="w-[35vw]">
        <h1 className="montserrat text-6xl mb-4 tracking-tighter">Your voice agent needs a canvas to breathe on</h1>
        <h3 className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt</h3>
        <div className="flex items-center gap-3">
          <button className="filled-rounded">Join the Waitlist</button>
          <button className="outline-rounded">Founder's Video</button>
        </div>
      </div>
      <div className="fixed top-5 right-5 flex items-center gap-8">
        <h1>Vision</h1>
        <h1>Mission</h1>
        <h1>Team</h1>
      </div>
    </div>
  );
}
