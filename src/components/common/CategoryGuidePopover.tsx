import {
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  PointerEvent,
} from "react";

import {
  categoryMap,
} from "../../data/categories";

// 마우스를 쓰는 넓은 화면에서만 hover로 열고 닫기
// (터치 / 좁은 화면은 버튼을 눌러서 열기)
const canHover = (
  e: PointerEvent
) =>
  e.pointerType === "mouse" &&
  window.matchMedia(
    "(min-width: 1024px)"
  ).matches;

const CategoryGuidePopover = () => {
  const [
    isOpen,
    setIsOpen,
  ] = useState(false);

  /* ========================================
     팝업 닫기 지연 Timer
  ======================================== */

  const closeTimerRef =
    useRef<
      ReturnType<
        typeof setTimeout
      > | null
    >(null);

  /* ========================================
     팝업 열기
  ======================================== */

  const handleOpen = () => {
    if (
      closeTimerRef.current
    ) {
      clearTimeout(
        closeTimerRef.current
      );

      closeTimerRef.current =
        null;
    }

    setIsOpen(true);
  };

  /* ========================================
        지연시간 적용
  ======================================== */

  const handleClose = () => {
    closeTimerRef.current =
      setTimeout(() => {
        setIsOpen(false);
      }, 300);
  };

  /* ========================================
     Esc 키로 닫기
  ======================================== */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (
      e: globalThis.KeyboardEvent
    ) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  return (
    <div
      className="relative inline-flex"
      onPointerEnter={(e) => {
        if (canHover(e)) {
          handleOpen();
        }
      }}
      onPointerLeave={(e) => {
        if (canHover(e)) {
          handleClose();
        }
      }}
    >
      {/* ? 버튼 */}
      <button
        type="button"
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            handleOpen();
          }
        }}
        className="
          flex
          h-5
          w-5
          cursor-help
          items-center
          justify-center
          rounded-full
          border
          border-gray-400
          bg-white
          text-xs
          font-bold
          text-gray-500
          transition
          hover:border-[#00337B]
          hover:text-[#00337B]
        "
        aria-label="강의 분야 분류 안내"
      >
        ?
      </button>

      {/* ========================================
          분류 설명
          좁은 화면: 화면 가운데 팝업 / 넓은 화면: 버튼 아래 팝업
      ======================================== */}

      {isOpen && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/40
            p-4
            lg:absolute
            lg:inset-auto
            lg:left-1/2
            lg:top-full
            lg:block
            lg:-translate-x-1/2
            lg:bg-transparent
            lg:p-0
            lg:pt-2
          "
          onClick={(e) => {
            // 팝업 바깥(어두운 배경)을 누르면 닫기
            if (
              e.target ===
              e.currentTarget
            ) {
              setIsOpen(false);
            }
          }}
        >
          {/* 실제 팝업 */}
          <div
            className="
              max-h-full
              w-full
              max-w-[650px]
              overflow-y-auto
              overscroll-contain
              rounded-xl
              border
              border-gray-200
              bg-white
              p-4
              shadow-xl
              lg:max-h-[450px]
              lg:w-[650px]
              lg:p-5
            "
          >
            <div className="relative mb-4">
              <h3 className="pr-10 text-base font-bold text-gray-900 lg:pr-0">
                강의 분야 분류 안내
              </h3>

              {/* 닫기 버튼 (좁은 화면에서만 표시) */}
              <button
                type="button"
                onClick={() =>
                  setIsOpen(false)
                }
                aria-label="닫기"
                className="absolute -right-2 -top-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-2xl text-gray-500 hover:bg-gray-100 hover:text-[#00337B] lg:hidden"
              >
                ×
              </button>

              <p className="mt-1 text-xs leading-5 text-gray-500">
                대분류는 강의 분야의 큰 범주이며,
                세부분류는 각 대분류에 포함되는
                구체적인 강의 분야입니다.
              </p>
            </div>

            {/* 표 */}
            <div className="overflow-hidden rounded-lg border border-gray-200">

              {/* 표 헤더 */}
              <div className="grid grid-cols-[96px_1fr] sm:grid-cols-[140px_1fr] bg-[#F1F5FA]">

                <div className="border-r border-gray-200 px-3 py-3 sm:px-4 text-sm font-bold text-[#00337B]">
                  대분류
                </div>

                <div className="px-3 py-3 sm:px-4 text-sm font-bold text-[#00337B]">
                  세부분류
                </div>

              </div>

              {/* 분류 목록 */}
              {Object.entries(
                categoryMap
              ).map(
                ([
                  category,
                  subCategories,
                ]) => (
                  <div
                    key={
                      category
                    }
                    className="grid grid-cols-[96px_1fr] sm:grid-cols-[140px_1fr] border-t border-gray-200"
                  >
                    {/* 대분류 */}
                    <div className="border-r border-gray-200 bg-gray-50 px-3 py-3 sm:px-4 text-sm font-semibold text-gray-800">
                      {
                        category
                      }
                    </div>

                    {/* 세부분류 */}
                    <div className="flex flex-wrap gap-1.5 px-3 py-3 sm:px-4">

                      {subCategories.length >
                      0 ? (
                        subCategories.map(
                          (
                            subCategory
                          ) => (
                            <span
                              key={
                                subCategory
                              }
                              className="
                                rounded-md
                                border
                                border-[#C7D5E6]
                                bg-[#F1F5FA]
                                px-2
                                py-1
                                text-xs
                                text-[#00337B]
                              "
                            >
                              {
                                subCategory
                              }
                            </span>
                          )
                        )
                      ) : (
                        <span className="text-xs text-gray-400">
                          별도 세부분류 없음
                        </span>
                      )}

                    </div>
                  </div>
                )
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CategoryGuidePopover;