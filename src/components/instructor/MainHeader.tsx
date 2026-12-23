// import CategoryGuidePopover from "../common/CategoryGuidePopover";

// type MainHeaderProps = {
//   userEmail: string;
//   onLogout: () => void;
// };

// const MainHeader = ({
//   userEmail,
//   onLogout,
// }: MainHeaderProps) => {
//   return (
//     <div className="relative mb-6">

//       <div className="flex items-center justify-center gap-2">
//         <h1 className="text-3xl font-bold text-gray-900">
//           전문 강사 조회
//         </h1>

//         <CategoryGuidePopover />
//       </div>

//       {/* 로그인 사용자 + 로그아웃 */}
//       <div className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-3">
//         <span className="text-sm text-gray-500">
//           {userEmail}
//         </span>

//         <button
//           type="button"
//           onClick={onLogout}
//           className="cursor-pointer rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-[#00337B] hover:text-[#00337B]"
//         >
//           로그아웃
//         </button>
//       </div>

//     </div>
//   );
// };

// export default MainHeader;

import CategoryGuidePopover from "../common/CategoryGuidePopover";

type MainHeaderProps = {
  userEmail: string;
  onLogout: () => void;
};

const MainHeader = ({
  userEmail,
  onLogout,
}: MainHeaderProps) => {
  return (
    <div className="relative mb-4 lg:mb-6">

      <div className="flex items-center justify-center gap-2">
        <h1 className="text-2xl font-bold lg:text-3xl text-gray-900">
          전문 강사 조회
        </h1>

        <CategoryGuidePopover />
      </div>

      {/* 로그인 사용자 + 로그아웃 (좁은 화면에서는 제목 아래에 표시) */}
      <div className="mt-3 flex items-center justify-between gap-3 md:absolute md:right-0 md:top-1/2 md:mt-0 md:-translate-y-1/2">
        <span className="min-w-0 truncate text-sm text-gray-500">
          {userEmail}
        </span>

        <button
          type="button"
          onClick={onLogout}
          className="shrink-0 cursor-pointer rounded-md border border-gray-300 bg-white px-3 py-1.5 lg:py-2 text-sm font-medium text-gray-600 transition hover:border-[#00337B] hover:text-[#00337B]"
        >
          로그아웃
        </button>
      </div>

    </div>
  );
};

export default MainHeader;