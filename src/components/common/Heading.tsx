const Heading = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <div className="w-full py-12 text-center ">
      <h1 className="text-3xl py-1 flex flex-col overflow-y-hidden items-center md:text-6xl font-bold text-black">{title}</h1>
      <p className="mt-4 text-lg md:text-xl font-light uppercase text-gray-500">
        {description}
      </p>
    </div>
  );
};

export default Heading;
