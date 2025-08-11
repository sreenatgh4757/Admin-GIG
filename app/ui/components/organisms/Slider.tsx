import Image from 'next/image';
import { useEffect, useState } from 'react';

interface SliderProps {
  sliderData: {
    title: string;
    subTitle: string;
    image: string;
  }[];
}

const Slider: React.FC<SliderProps> = ({ sliderData }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderData.length);
    }, 7000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative flex flex-col flex-1 bg-[#FAFAFA]">
      {sliderData.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 flex items-center justify-center  ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="flex flex-col w-[70%] h-full items-center justify-center">
            <div className="flex w-full items-center justify-center">
              <h1 className="text-[50px] text-center">{image.title}</h1>
            </div>
            <div className="flex w-2/3 items-center justify-center">
              <h1 className="text-md text-[#777777] font-light text-center">
                {image.subTitle}
              </h1>
            </div>
            <div className="flex w-full items-center justify-center my-8">
              <Image src={image.image} alt={`Slide 0${index}`} className="" />
            </div>
             
          </div>
        </div>
      ))}
      <div className="flex w-20 mt-8 absolute bottom-32 left-[45%] right-auto justify-between">
        {sliderData.map((image, index) => (
          <div
            key={index}
            className={`flex w-6 rounded-xl h-1 bg-[#777777] ${index == currentIndex && '!bg-black'}`}
            onClick={() => setCurrentIndex(index)}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Slider;
