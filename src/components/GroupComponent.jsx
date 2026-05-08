import PropTypes from "prop-types";

const GroupComponent = ({ className = "" }) => {
  return (
    <div
      className={`absolute top-[3.5rem] left-[33.5rem] w-[41.25rem] h-[3.938rem] shrink-0 text-left text-[2.688rem] text-[#fff] font-[Inter] ${className}`}
    >
      <div className="absolute h-full top-[0rem] bottom-[0rem] left-[0rem] rounded-[15.8px] bg-[#1c1917] w-[4.431rem]" />
      <h1 className="m-0 absolute top-[0.75rem] left-[0.438rem] text-[length:inherit] tracking-[-2.15px] leading-[2.688rem] font-semibold font-[inherit] flex items-center mq450:text-[1.625rem] mq450:leading-[1.625rem] mq767:text-[2.125rem] mq767:leading-[2.125rem]">
        TC
      </h1>
      <div className="absolute top-[0.188rem] left-[5.063rem] text-[3.544rem] tracking-[-2.83px] leading-[3.544rem] font-semibold mq450:text-[2.125rem] mq450:leading-[2.125rem] mq767:text-[2.813rem] mq767:leading-[2.813rem]">
        The Catering Company
      </div>
    </div>
  );
};

GroupComponent.propTypes = {
  className: PropTypes.string,
};

export default GroupComponent;
