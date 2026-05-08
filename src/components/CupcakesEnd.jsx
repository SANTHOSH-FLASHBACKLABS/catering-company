import { useCallback } from "react";
import GroupComponent from "./GroupComponent";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

const CupcakesEnd = ({ className = "" }) => {
  const navigate = useNavigate();

  const onGroupClick = useCallback(() => {
    navigate("/macbook-pro-16-6");
  }, [navigate]);

  const onGroupImageClick = useCallback(() => {
    navigate("/macbook-pro-16-3");
  }, [navigate]);

  return (
    <div
      className={`absolute top-[7.438rem] left-[260.188rem] bg-[#704433] w-[108rem] h-[69.813rem] overflow-hidden text-center text-[2.438rem] text-[#fff] font-['Instrument_Serif'] ${className}`}
    >
      <div className="absolute top-[31.688rem] left-[20.5rem] rounded-[50%] border-[#c2a5a5] border-solid border-[0px] box-border w-[67rem] h-[67rem] shrink-0" />
      <div className="absolute top-[-66.562rem] left-[145.75rem] [filter:blur(100px)] rounded-[50%] bg-[rgba(255,245,245,0.2)] w-[42.625rem] h-[41.188rem] shrink-0" />
      <div className="absolute top-[-4.562rem] left-[-4.937rem] [filter:blur(250px)] rounded-[50%] bg-[#a76b68] w-[37.875rem] h-[37.188rem] shrink-0" />
      <div className="absolute top-[-4.562rem] left-[74.563rem] [filter:blur(500px)] rounded-[50%] bg-[#391d0f] w-[42.625rem] h-[41.188rem] shrink-0" />
      <img
        className="absolute top-[1.688rem] left-[92.438rem] w-[15.563rem] h-[22.563rem] object-cover shrink-0"
        loading="lazy"
        alt=""
        src="/image-1001977337@2x.png"
      />
      <img
        className="absolute top-[17.175rem] left-[4.006rem] w-[14.094rem] h-[23.125rem] object-contain shrink-0"
        alt=""
        src="/image-1001977336@2x.png"
      />
      <img
        className="absolute top-[19.563rem] left-[86.313rem] rounded-[35px] w-[16.75rem] h-[17.825rem] object-contain shrink-0"
        alt=""
        src="/image-1001977338@2x.png"
      />
      <img
        className="absolute top-[1.688rem] left-[75.5rem] w-[18.856rem] h-[18.669rem] object-contain shrink-0"
        alt=""
        src="/image-1001977339@2x.png"
      />
      <img
        className="absolute top-[7.375rem] left-[9rem] w-[18.856rem] h-[18.669rem] object-contain shrink-0"
        loading="lazy"
        alt=""
        src="/image-1001977339@2x.png"
      />
      <img
        className="absolute top-[-2.687rem] left-[-3.531rem] rounded-[69px] w-[23.338rem] h-[22.475rem] object-contain shrink-0"
        alt=""
        src="/image-10019773371@2x.png"
      />
      <div className="absolute top-[3.5rem] left-[40rem] w-[35.631rem] h-[3.544rem] shrink-0">
        <div className="absolute w-full top-[0rem] right-[0rem] left-[0rem] h-full flex flex-col items-start shrink-0" />
      </div>
      <img
        className="absolute top-[40.25rem] left-[29rem] w-[50rem] h-[50rem] object-cover shrink-0"
        alt=""
        src="/Group-9@2x.png"
      />
      <img
        className="absolute top-[40.25rem] left-[29rem] w-[50rem] h-[50rem] object-cover shrink-0"
        alt=""
        src="/Group-2@2x.png"
      />
      <img
        className="absolute top-[40.25rem] left-[29rem] w-[50rem] h-[50rem] object-cover shrink-0"
        alt=""
        src="/Group-7@2x.png"
      />
      <img
        className="absolute top-[40.25rem] left-[29rem] w-[50rem] h-[50rem] object-cover shrink-0"
        alt=""
        src="/Group-3@2x.png"
      />
      <img
        className="absolute top-[40.25rem] left-[29rem] w-[50rem] h-[50rem] object-cover shrink-0"
        alt=""
        src="/Group-1597884893@2x.png"
      />
      <img
        className="absolute top-[30.031rem] left-[18.769rem] w-[70.444rem] h-[70.444rem] object-contain shrink-0"
        alt=""
        src="/Group-81@2x.png"
      />
      <div className="absolute top-[39.875rem] left-[30.25rem] rounded-[50%] bg-[#fff] w-[1.875rem] h-[1.875rem] shrink-0" />
      <GroupComponent />
      <img
        className="absolute top-[35.55rem] left-[25.95rem] w-[5.806rem] h-[5.625rem] object-contain shrink-0"
        alt=""
        src="/Group16@2x.png"
      />
      <h2 className="m-0 absolute top-[11.563rem] left-[49.875rem] text-[length:inherit] tracking-[1px] leading-[2.438rem] font-normal font-[inherit] shrink-0 mq450:text-[1.438rem] mq450:leading-[1.438rem] mq767:text-[1.938rem] mq767:leading-[1.938rem]">
        Cupcakes
      </h2>
      <div className="absolute top-[15.563rem] left-[calc(50%_-_318px)] text-[1.25rem] tracking-[0.6px] leading-[1.25rem] font-light font-[Inter] flex items-center justify-center w-[39.688rem] shrink-0 mq450:text-[1rem] mq450:leading-[1rem]">
        Cupcakes are small, individual‑sized cakes baked in cup‑shaped liners
        and finished with rich frosting and decorative toppings. Light, moist,
        and perfect for any occasion, they offer a bite‑sized indulgence that’s
        easy to serve and ideal for parties, weddings, and corporate events.
      </div>
      <img
        className="absolute top-[28.213rem] left-[33.7rem] w-[12.294rem] h-[6.975rem] object-contain shrink-0"
        alt=""
        src="/Group4@2x.png"
      />
      <img
        className="absolute top-[43.625rem] left-[17.281rem] w-[7.556rem] h-[12.944rem] object-contain shrink-0"
        alt=""
        src="/Group3@2x.png"
      />
      <img
        className="absolute top-[27.494rem] left-[49.363rem] w-[13.5rem] h-[2.919rem] object-contain shrink-0"
        alt=""
        src="/Group18@2x.png"
      />
      <img
        className="absolute top-[30.313rem] left-[67.75rem] w-[6.069rem] h-[4.088rem] object-contain shrink-0"
        alt=""
        src="/Group1@2x.png"
      />
      <img
        className="absolute top-[34.763rem] left-[75.244rem] w-[9.481rem] h-[9.888rem] object-contain shrink-0"
        alt=""
        src="/Group10@2x.png"
      />
      <img
        className="absolute top-[46.638rem] left-[84.731rem] w-[5.6rem] h-[9.819rem] object-contain shrink-0"
        alt=""
        src="/Group2@2x.png"
      />
      <img
        className="absolute top-[56.25rem] left-[91.563rem] w-[10rem] h-[10rem] cursor-pointer shrink-0"
        alt=""
        src="/Group-1597884892.svg"
        onClick={onGroupClick}
      />
      <img
        className="absolute top-[56.25rem] left-[6.063rem] w-[10rem] h-[10rem] object-contain cursor-pointer shrink-0"
        loading="lazy"
        alt=""
        src="/Group-1597884891@2x.png"
        onClick={onGroupImageClick}
      />
    </div>
  );
};

CupcakesEnd.propTypes = {
  className: PropTypes.string,
};

export default CupcakesEnd;
