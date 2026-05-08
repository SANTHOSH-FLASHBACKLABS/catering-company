import { useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

const MacBookPro3 = ({
  className = "",
  macBookPro166Left,
  group9,
  group2,
  group7,
  group3,
  group1597884893,
  group1,
  group4,
  group5,
  group8,
  group10,
  group1597884892,
  onGroupClick1,
  group1597884891,
  onGroupImageClick1,
  image1001977359,
  image1001977359IconLeft,
  image1001977360,
  image1001977360IconTop,
  image1001977360IconLeft,
}) => {
  const macBookPro166Style = useMemo(() => {
    return {
      left: macBookPro166Left,
    };
  }, [macBookPro166Left]);

  const image1001977359IconStyle = useMemo(() => {
    return {
      left: image1001977359IconLeft,
    };
  }, [image1001977359IconLeft]);

  const image1001977360IconStyle = useMemo(() => {
    return {
      top: image1001977360IconTop,
      left: image1001977360IconLeft,
    };
  }, [image1001977360IconTop, image1001977360IconLeft]);

  const navigate = useNavigate();

  const onGroupClick = useCallback(() => {
    navigate("/macbook-pro-16-5");
  }, [navigate]);

  const onGroupImageClick = useCallback(() => {
    navigate("/cupcakes-end");
  }, [navigate]);

  return (
    <div
      className={`absolute top-[126.5rem] left-[517.125rem] bg-[#585858] w-[108rem] h-[69.813rem] overflow-hidden text-center text-[2.688rem] text-[#fff] font-[Inter] ${className}`}
      style={macBookPro166Style}
    >
      <div className="absolute top-[31.688rem] left-[20.5rem] rounded-[50%] border-[#c2a5a5] border-solid border-[0px] box-border w-[67rem] h-[67rem] shrink-0" />
      <div className="absolute top-[-66.562rem] left-[145.75rem] [filter:blur(100px)] rounded-[50%] bg-[rgba(255,245,245,0.2)] w-[42.625rem] h-[41.188rem] shrink-0" />
      <div className="absolute top-[-1.75rem] left-[-3.75rem] [filter:blur(250px)] rounded-[50%] bg-[#444] w-[37.875rem] h-[37.188rem] shrink-0" />
      <div className="absolute top-[-5.187rem] left-[72.438rem] [filter:blur(500px)] rounded-[50%] bg-[#c9c4c2] w-[42.625rem] h-[41.188rem] shrink-0" />
      <div className="absolute top-[3.5rem] left-[40rem] w-[35.631rem] h-[3.544rem] shrink-0">
        <div className="absolute w-full top-[0rem] right-[0rem] left-[0rem] h-full flex flex-col items-start shrink-0" />
      </div>
      <img
        className="absolute top-[40.688rem] left-[29rem] w-[50rem] h-[50rem] object-cover shrink-0"
        alt=""
        src={group9}
      />
      <img
        className="absolute top-[40.688rem] left-[29rem] w-[50rem] h-[50rem] object-cover shrink-0"
        alt=""
        src={group2}
      />
      <img
        className="absolute top-[40.688rem] left-[29rem] w-[50rem] h-[50rem] object-cover shrink-0"
        alt=""
        src={group7}
      />
      <img
        className="absolute top-[40.688rem] left-[29rem] w-[50rem] h-[50rem] object-cover shrink-0"
        alt=""
        src={group3}
      />
      <img
        className="absolute top-[30.331rem] left-[18.719rem] w-[70.713rem] h-[70.713rem] object-contain shrink-0"
        alt=""
        src={group1597884893}
      />
      <div className="absolute top-[33.5rem] left-[40rem] rounded-[50%] bg-[#fff] w-[1.875rem] h-[1.875rem] shrink-0" />
      <div className="absolute top-[3.5rem] left-[33.5rem] w-[41.25rem] h-[3.938rem] shrink-0 text-left">
        <div className="absolute h-full top-[0rem] bottom-[0rem] left-[0rem] rounded-[15.8px] bg-[#1c1917] w-[4.431rem]" />
        <h1 className="m-0 absolute top-[0.75rem] left-[0.438rem] text-[length:inherit] tracking-[-2.15px] leading-[2.688rem] font-semibold font-[inherit] flex items-center mq450:text-[1.625rem] mq450:leading-[1.625rem] mq767:text-[2.125rem] mq767:leading-[2.125rem]">
          TC
        </h1>
        <div className="absolute top-[0.188rem] left-[5.063rem] text-[3.544rem] tracking-[-2.83px] leading-[3.544rem] font-semibold mq450:text-[2.125rem] mq450:leading-[2.125rem] mq767:text-[2.813rem] mq767:leading-[2.813rem]">
          The Catering Company
        </div>
      </div>
      <img
        className="absolute top-[35.55rem] left-[25.95rem] w-[5.806rem] h-[5.625rem] object-contain shrink-0"
        alt=""
        src="/Group13@2x.png"
      />
      <h2 className="m-0 absolute top-[11.563rem] left-[49.875rem] text-[2.438rem] tracking-[1px] leading-[2.438rem] font-normal font-['Instrument_Serif'] shrink-0 mq450:text-[1.438rem] mq450:leading-[1.438rem] mq767:text-[1.938rem] mq767:leading-[1.938rem]">
        Cupcakes
      </h2>
      <div className="absolute top-[15.563rem] left-[calc(50%_-_318px)] text-[1.25rem] tracking-[0.6px] leading-[1.25rem] font-light flex items-center justify-center w-[39.688rem] shrink-0 mq450:text-[1rem] mq450:leading-[1rem]">
        Cupcakes are small, individual‑sized cakes baked in cup‑shaped liners
        and finished with rich frosting and decorative toppings. Light, moist,
        and perfect for any occasion, they offer a bite‑sized indulgence that’s
        easy to serve and ideal for parties, weddings, and corporate events.
      </div>
      <img
        className="absolute top-[28.188rem] left-[33.706rem] w-[12.275rem] h-[7.031rem] object-contain shrink-0"
        alt=""
        src={group1}
      />
      <img
        className="absolute top-[43.625rem] left-[17.281rem] w-[7.556rem] h-[12.944rem] object-contain shrink-0"
        alt=""
        src={group4}
      />
      <img
        className="absolute top-[27.494rem] left-[49.363rem] w-[13.5rem] h-[2.919rem] object-contain shrink-0"
        alt=""
        src={group5}
      />
      <img
        className="absolute top-[30.313rem] left-[67.75rem] w-[6.069rem] h-[4.088rem] object-contain shrink-0"
        alt=""
        src="/Group1@2x.png"
      />
      <img
        className="absolute top-[34.763rem] left-[75.244rem] w-[9.481rem] h-[9.888rem] object-contain shrink-0"
        alt=""
        src={group8}
      />
      <img
        className="absolute top-[46.638rem] left-[84.731rem] w-[5.6rem] h-[9.819rem] object-contain shrink-0"
        alt=""
        src={group10}
      />
      <img
        className="absolute top-[56.25rem] left-[91.563rem] w-[10rem] h-[10rem] cursor-pointer shrink-0"
        loading="lazy"
        alt=""
        src={group1597884892}
        onClick={onGroupClick1}
      />
      <img
        className="absolute top-[56.25rem] left-[6.063rem] w-[10rem] h-[10rem] object-contain cursor-pointer shrink-0"
        loading="lazy"
        alt=""
        src={group1597884891}
        onClick={onGroupImageClick1}
      />
      <img
        className="absolute top-[-29.312rem] left-[-35.437rem] w-[74.669rem] h-[69.819rem] object-contain shrink-0"
        alt=""
        src={image1001977359}
        style={image1001977359IconStyle}
      />
      <img
        className="absolute top-[-23.25rem] left-[64.813rem] w-[74.581rem] h-[74.488rem] object-contain shrink-0"
        alt=""
        src={image1001977360}
        style={image1001977360IconStyle}
      />
    </div>
  );
};

MacBookPro3.propTypes = {
  className: PropTypes.string,
  group9: PropTypes.string,
  group2: PropTypes.string,
  group7: PropTypes.string,
  group3: PropTypes.string,
  group1597884893: PropTypes.string,
  group1: PropTypes.string,
  group4: PropTypes.string,
  group5: PropTypes.string,
  group8: PropTypes.string,
  group10: PropTypes.string,
  group1597884892: PropTypes.string,
  group1597884891: PropTypes.string,
  image1001977359: PropTypes.string,
  image1001977360: PropTypes.string,

  /** Style props */
  macBookPro166Left: PropTypes.string,
  image1001977359IconLeft: PropTypes.string,
  image1001977360IconTop: PropTypes.string,
  image1001977360IconLeft: PropTypes.string,

  /** Action props */
  onGroupClick1: PropTypes.func,
  onGroupImageClick1: PropTypes.func,
};

export default MacBookPro3;
