import Slogan from "./Slogan";

function ImageContainer() {
  return (
    <div className="relative h-screen w-full">
      <img
        src="/login1.jpg"
        alt="the page Image"
        className="h-screen w-screen object-cover"
      />
      <Slogan />
    </div>
  );
}

export default ImageContainer;
