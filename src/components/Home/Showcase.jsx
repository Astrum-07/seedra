import React from "react";
import background from "../../assets/img/show-bg.png";
import backgroundbg from "../../assets/img/barg.png";
import Sedshow from "../../assets/img/sedshow.png"
const Showcase = () => {
  return (
    <div className="mycontainer">
      <div className="parent ">
        <div
          style={{ backgroundImage: `url(${background})` }}
          className="sm:h-[500px] h-auto bg-no-repeat bg-cover bg-center flex sm:flex-row flex-col items-center justify-between gap-3 sm:p-10 p-4  rounded-2xl my-7"
        >
          <div className="l sm:w-[60%] w-full flex flex-col items-start gap-3 sm:order-0 order-2">
            <h1 className="font-semibold lg:text-5xl tsm:ext-3xl text-2xl leading-[112%] -tracking-wider">
              SEEDRA Basil Seeds for Indoor and Outdoor Planting
            </h1>
            <p className=" font-light sm:text-base text-[10px] leading-[175%]">
              Be sure of our quality - the freshest batches of this season.
              Non-GMO, Heirloom - our seeds were tested and have the best
              germination ratings. Your easy growing experience is our guarantee
            </p>
            <div className=" flex items-center gap-3">
              <svg
                width="46"
                height="46"
                viewBox="0 0 46 46"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M36.2651 21.7765C35.4967 20.047 34.3797 18.4947 32.9839 17.2167L31.832 16.1599C31.7929 16.125 31.7459 16.1002 31.6949 16.0877C31.644 16.0753 31.5908 16.0755 31.54 16.0884C31.4892 16.1013 31.4424 16.1265 31.4036 16.1617C31.3648 16.1969 31.3352 16.2411 31.3175 16.2905L30.8029 17.7669C30.4823 18.6931 29.8925 19.6391 29.0574 20.5692C29.002 20.6286 28.9386 20.6444 28.8951 20.6484C28.8516 20.6523 28.7843 20.6444 28.7249 20.589C28.6695 20.5415 28.6418 20.4703 28.6457 20.399C28.7922 18.0162 28.0797 15.3286 26.5202 12.4036C25.2299 9.97329 23.4368 8.07734 21.1965 6.75532L19.5618 5.79349C19.3481 5.66683 19.075 5.83307 19.0868 6.08244L19.1739 7.98234C19.2333 9.28061 19.0829 10.4285 18.7266 11.3824C18.2912 12.55 17.6659 13.6346 16.8663 14.6083C16.3099 15.285 15.6792 15.897 14.9862 16.433C13.3171 17.7161 11.9599 19.3601 11.0162 21.2421C10.0748 23.1405 9.58449 25.2306 9.58334 27.3495C9.58334 29.2177 9.95145 31.0266 10.6797 32.7326C11.383 34.3751 12.3978 35.8657 13.6681 37.1221C14.9506 38.3888 16.4388 39.3862 18.0973 40.0789C19.8151 40.7993 21.6359 41.1634 23.516 41.1634C25.3961 41.1634 27.2168 40.7993 28.9347 40.0828C30.5891 39.3942 32.0935 38.3899 33.3638 37.1261C34.6463 35.8595 35.6516 34.3792 36.3522 32.7365C37.0794 31.0352 37.4525 29.2037 37.4486 27.3535C37.4486 25.4219 37.0528 23.5457 36.2651 21.7765V21.7765Z"
                  fill="#E55C5C"
                />
              </svg>

              <h3 className=" font-semibold text-[42px] leading-[129%]">
                $12.56
              </h3>
              <s className="font-semibold text-[22px] leading-[245%] text-gray-500">
                $15.56
              </s>
            </div>
<div className="flex items-center gap-3">

            <button className="sm:w-[153px]  h-[51px] font-medium sm:text-base text-[12px] leading-[178%] tracking-[-0.04em] px-[33px] py-[11px] rounded-lg bg-green-600 text-white hover:bg-green-400 transition-[1s] cursor-pointer">Add to card</button>
            <button className="sm:w-[153px]  h-[51px] font-medium sm:text-base text-[12px] leading-[178%] tracking-[-0.04em] px-[33px] py-[11px] rounded-lg bg-white text-green-600 hover:bg-green-200 transition-[1s] cursor-pointer">Discover</button>
</div>
          </div>

          <div className="r -translate-x-6 ">
            <img src={Sedshow} alt="" />
          </div>
        </div>

        <div   style={{ backgroundImage: `url(${backgroundbg})` }} className="rounded-xl w-full h-[100px] bg-cover bg-center bg-no-repeat text-center py-3 my-3">
            <h2 className="font-semibold text-2xl leading-[131%] tracking-[-0.02em]">We sell seeds </h2>
            <p className="font-medium text-base leading-[178%] tracking-[-0.04em] text-gray-500">that always sprout and gardening supplies which never break</p>
        </div>
      </div>
    </div>
  );
};

export default Showcase;
