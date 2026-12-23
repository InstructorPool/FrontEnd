// import {
//   useCallback,
//   useEffect,
//   useMemo,
//   useState,
// } from "react";

// import {
//   categoryMap,
// } from "../data/categories";

// import type {
//   Instructor,
//   ViewMode,
// } from "../types/instructor";

// import MainHeader from "../components/instructor/MainHeader";

// import InstructorSearchFilters from "../components/instructor/InstructorSearchFilters";

// import InstructorSortBar from "../components/instructor/InstructorSortBar";

// import InstructorModal from "../components/instructor/InstructorModal";

// import {
//   isSubsequence,
// } from "../utils/instructorSearch";
// import InstructorCard from "../components/InstructorCard";
// import InstructorList from "../components/instructor/InstructorList";

// // [로그인 기능 추가]
// type MainPageProps = {
//   userEmail: string;
//   onLogout: () => void;
// };

// const MainPage = ({
//   userEmail,
//   onLogout,
// }: MainPageProps) => {
//   /* ========================================
//      강사 데이터
//   ======================================== */

//   const [
//     instructors,
//     setInstructors,
//   ] =
//     useState<Instructor[]>(
//       []
//     );

//   const [
//     isLoading,
//     setIsLoading,
//   ] = useState(true);

//   const [
//     loadError,
//     setLoadError,
//   ] = useState("");

//   /* ========================================
//      검색 / 필터
//   ======================================== */

//   const [
//     category,
//     setCategory,
//   ] = useState("전체");

//   const [
//     subCategory,
//     setSubCategory,
//   ] = useState("전체");

//   const [
//     searchType,
//     setSearchType,
//   ] = useState("전체");

//   const [
//     keyword,
//     setKeyword,
//   ] = useState("");

//   const [
//     searchKeyword,
//     setSearchKeyword,
//   ] = useState("");

//   // KISIA 강의 이력이 있는 강사 조회
//   const [
//     onlyKisia,
//     setOnlyKisia,
//   ] = useState(false);

//   // 만족도가 등록된 강사 조회
//   const [
//     onlySatisfaction,
//     setOnlySatisfaction,
//   ] = useState(false);

//   const [
//     sort,
//     setSort,
//   ] = useState("name");

//   // 카드 / 목록 보기 (마지막 선택을 브라우저에 기억)
//   const [
//     viewMode,
//     setViewMode,
//   ] = useState<ViewMode>(() =>
//     localStorage.getItem(
//       "instructorViewMode"
//     ) === "list"
//       ? "list"
//       : "card"
//   );

//   const [
//     selectedInstructor,
//     setSelectedInstructor,
//   ] =
//     useState<Instructor | null>(
//       null
//     );

//   const subCategories =
//     category === "전체"
//       ? []
//       : categoryMap[
//           category
//         ] ?? [];

//   /* ========================================
//      API에서 강사 데이터 가져오기
//   ======================================== */

//   useEffect(() => {
//     const loadInstructors =
//       async () => {
//         try {
//           setIsLoading(true);
//           setLoadError("");

//           const response =
//             await fetch(
//               "/api/instructors",
//               {
//                 method:
//                   "GET",

//                 cache:
//                   "no-store",

//                 // ✅ [로그인 기능 추가]
//                 // HttpOnly 로그인 쿠키를 API 요청에 함께 전달
//                 credentials:
//                   "include",
//               }
//             );

//           if (
//             !response.ok
//           ) {
//             throw new Error(
//               `HTTP ${response.status}`
//             );
//           }

//           const data =
//             (await response.json()) as Instructor[];

//           setInstructors(
//             data
//           );
//         } catch (error) {
//           console.error(
//             "강사 데이터 조회 실패:",
//             error
//           );

//           setLoadError(
//             "강사 정보를 불러오지 못했습니다."
//           );
//         } finally {
//           setIsLoading(
//             false
//           );
//         }
//       };

//     loadInstructors();
//   }, []);

//   /* ========================================
//      Events
//   ======================================== */

//   const handleCategoryChange = (
//     value: string
//   ) => {
//     setCategory(value);
//     setSubCategory(
//       "전체"
//     );
//   };

//   const handleSearch = () => {
//     setSearchKeyword(
//       keyword
//     );
//   };

//   const handleViewModeChange = (
//     value: ViewMode
//   ) => {
//     setViewMode(value);
//     localStorage.setItem(
//       "instructorViewMode",
//       value
//     );
//   };

//   const handleCloseModal =
//     useCallback(() => {
//       setSelectedInstructor(
//         null
//       );
//     }, []);

//   /* ========================================
//      Filter / Sort
//   ======================================== */

//   const filteredInstructors =
//     useMemo(() => {
//       const result =
//         instructors.filter(
//           (instructor) => {

//             const categoryMatch =
//               category ===
//                 "전체" ||
//               instructor.categories.includes(
//                 category
//               );

//             const subCategoryMatch =
//               subCategory ===
//                 "전체" ||
//               instructor.subCategories.includes(
//                 subCategory
//               );

//             // 체크했으면 KISIA 강의 이력이 1개 이상인 강사만 통과
//             const kisiaMatch =
//               !onlyKisia ||
//               (
//                 instructor
//                   .kisiaLectureHistories
//                   ?.length ??
//                 0
//               ) > 0;

//             // 체크했으면 만족도 값이 있는 강사만 통과
//             const satisfactionMatch =
//               !onlySatisfaction ||
//               Boolean(
//                 instructor
//                   .satisfaction
//                   ?.trim()
//               );

//             const targetKeyword =
//               searchKeyword
//                 .trim()
//                 .toLowerCase();

//             if (
//               !targetKeyword
//             ) {
//               return (
//                 categoryMatch &&
//                 subCategoryMatch &&
//                 kisiaMatch &&
//                 satisfactionMatch
//               );
//             }

//             let searchMatch =
//               false;

//             if (
//               searchType ===
//               "이름"
//             ) {
//               searchMatch =
//                 isSubsequence(
//                   targetKeyword,
//                   instructor.name
//                 );
//             } else if (
//               searchType ===
//               "기업명"
//             ) {
//               searchMatch =
//                 instructor.company
//                   .toLowerCase()
//                   .includes(
//                     targetKeyword
//                   );
//             } else if (
//               searchType ===
//               "강의분야"
//             ) {
//               searchMatch =
//                 instructor.topics.some(
//                   (topic) =>
//                     topic
//                       .toLowerCase()
//                       .includes(
//                         targetKeyword
//                       )
//                 );
//             } else {
//               searchMatch =
//                 isSubsequence(
//                   targetKeyword,
//                   instructor.name
//                 ) ||
//                 instructor.company
//                   .toLowerCase()
//                   .includes(
//                     targetKeyword
//                   ) ||
//                 instructor.department
//                   .toLowerCase()
//                   .includes(
//                     targetKeyword
//                   ) ||
//                 instructor.role
//                   .toLowerCase()
//                   .includes(
//                     targetKeyword
//                   ) ||
//                 instructor.topics.some(
//                   (topic) =>
//                     topic
//                       .toLowerCase()
//                       .includes(
//                         targetKeyword
//                       )
//                 ) ||

//                 // KISIA 강의 이력의 기간 / 강의 내용도 전체 검색에 포함
//                 instructor
//                   .kisiaLectureHistories
//                   ?.some(
//                     (lecture) =>
//                       (
//                         lecture.period ??
//                         ""
//                       )
//                         .toLowerCase()
//                         .includes(
//                           targetKeyword
//                         ) ||
//                       lecture.content
//                         .toLowerCase()
//                         .includes(
//                           targetKeyword
//                         )
//                   ) === true;
//             }

//             return (
//               categoryMatch &&
//               subCategoryMatch &&
//               kisiaMatch &&
//               satisfactionMatch &&
//               searchMatch
//             );
//           }
//         );

//       return [
//         ...result,
//       ].sort(
//         (a, b) => {
//           if (
//             sort === "name"
//           ) {
//             return a.name.localeCompare(
//               b.name,
//               "ko"
//             );
//           }

//           if (
//             sort ===
//             "company"
//           ) {
//             return a.company.localeCompare(
//               b.company,
//               "ko"
//             );
//           }

//           if (
//             sort ===
//             "career"
//           ) {
//             return (
//               b.career -
//               a.career
//             );
//           }

//           return 0;
//         }
//       );
//     }, [
//       instructors,
//       category,
//       subCategory,
//       searchType,
//       searchKeyword,
//       sort,
//       onlyKisia,
//       onlySatisfaction,
//     ]);

//   return (
//     <main className="min-h-screen bg-white px-6">

//       <div className="mx-auto max-w-7xl">

//         {/* ========================================
//             제목 + 검색 고정
//         ======================================== */}

//         <div className="sticky top-0 z-40 bg-white/95 pb-5 pt-8 backdrop-blur-sm">

//           <MainHeader
//             userEmail={
//               userEmail
//             }
//             onLogout={
//               onLogout
//             }
//           />

//           <InstructorSearchFilters
//             category={
//               category
//             }
//             subCategory={
//               subCategory
//             }
//             subCategories={
//               subCategories
//             }
//             searchType={
//               searchType
//             }
//             keyword={
//               keyword
//             }
//             onlyKisia={
//               onlyKisia
//             }

//             onlySatisfaction={
//               onlySatisfaction
//             }

//             onCategoryChange={
//               handleCategoryChange
//             }
//             onSubCategoryChange={
//               setSubCategory
//             }
//             onSearchTypeChange={
//               setSearchType
//             }
//             onKeywordChange={
//               setKeyword
//             }
//             onOnlyKisiaChange={
//               setOnlyKisia
//             }
//             onOnlySatisfactionChange={
//               setOnlySatisfaction
//             }
//             onSearch={
//               handleSearch
//             }
//           />

//         </div>

//         {/* ========================================
//             Loading / Error
//         ======================================== */}

//         {isLoading && (
//           <div className="flex h-64 items-center justify-center">
//             <div className="flex flex-col items-center gap-4">

//               {/* 로딩 스피너 */}
//               <div
//                 className="
//                   h-10
//                   w-10
//                   animate-spin
//                   rounded-full
//                   border-4
//                   border-gray-200
//                   border-t-[#00337B]
//                 "
//               />

//               <p className="text-sm text-gray-500">
//                 강사 정보를 불러오는 중입니다...
//               </p>

//             </div>
//           </div>
//         )}

//         {!isLoading &&
//           loadError && (
//             <div className="flex h-64 items-center justify-center rounded-2xl bg-red-50 text-red-600">
//               {loadError}
//             </div>
//           )}

//         {/* ========================================
//             정상 데이터
//         ======================================== */}

//         {!isLoading &&
//           !loadError && (
//             <>

//               <InstructorSortBar
//                 count={
//                   filteredInstructors.length
//                 }
//                 sort={sort}
//                 onSortChange={
//                   setSort
//                 }
//                 viewMode={viewMode}
//                 onViewModeChange={
//                   handleViewModeChange
//                 }
//               />

//               {filteredInstructors.length >
//               0 ? (
//                 viewMode === "list" ? (
//                 <InstructorList
//                   instructors={
//                     filteredInstructors
//                   }
//                   onOpen={
//                     setSelectedInstructor
//                   }
//                 />
//                 ) : (
//                 <section className="grid grid-cols-1 gap-5 pb-12 md:grid-cols-2 xl:grid-cols-3">

//                   {filteredInstructors.map(
//                     (
//                       instructor
//                     ) => (
//                       <InstructorCard
//                         key={
//                           instructor.id
//                         }
//                         instructor={
//                           instructor
//                         }
//                         onOpen={
//                           setSelectedInstructor
//                         }
//                       />
//                     )
//                   )}

//                 </section>
//                 )
//               ) : (
//                 <div className="flex h-60 items-center justify-center rounded-2xl bg-gray-50 text-gray-500">
//                   검색 조건에 맞는 강사님이 없습니다.
//                 </div>
//               )}

//             </>
//           )}

//       </div>

//       {/* ========================================
//           Modal
//       ======================================== */}

//       {selectedInstructor && (
//         <InstructorModal
//           instructor={
//             selectedInstructor
//           }
//           onClose={
//             handleCloseModal
//           }
//         />
//       )}

//     </main>
//   );
// };

// export default MainPage;


import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  categoryMap,
} from "../data/categories";

import type {
  Instructor,
  ViewMode,
} from "../types/instructor";

import MainHeader from "../components/instructor/MainHeader";

import InstructorSearchFilters from "../components/instructor/InstructorSearchFilters";

import InstructorSortBar from "../components/instructor/InstructorSortBar";

import InstructorModal from "../components/instructor/InstructorModal";

import {
  isSubsequence,
} from "../utils/instructorSearch";
import InstructorCard from "../components/InstructorCard";
import InstructorList from "../components/instructor/InstructorList";

// ✅ [로그인 기능 추가]
type MainPageProps = {
  userEmail: string;
  onLogout: () => void;
};

const MainPage = ({
  userEmail,
  onLogout,
}: MainPageProps) => {
  /* ========================================
     강사 데이터
  ======================================== */

  const [
    instructors,
    setInstructors,
  ] =
    useState<Instructor[]>(
      []
    );

  const [
    isLoading,
    setIsLoading,
  ] = useState(true);

  const [
    loadError,
    setLoadError,
  ] = useState("");

  /* ========================================
     검색 / 필터
  ======================================== */

  const [
    category,
    setCategory,
  ] = useState("전체");

  const [
    subCategory,
    setSubCategory,
  ] = useState("전체");

  const [
    searchType,
    setSearchType,
  ] = useState("전체");

  const [
    keyword,
    setKeyword,
  ] = useState("");

  const [
    searchKeyword,
    setSearchKeyword,
  ] = useState("");

  // KISIA 강의 이력이 있는 강사 조회
  const [
    onlyKisia,
    setOnlyKisia,
  ] = useState(false);

  // 만족도가 등록된 강사 조회
  const [
    onlySatisfaction,
    setOnlySatisfaction,
  ] = useState(false);

  const [
    sort,
    setSort,
  ] = useState("name");

  // 카드 / 목록 보기 (마지막 선택을 브라우저에 기억)
  const [
    viewMode,
    setViewMode,
  ] = useState<ViewMode>(() =>
    localStorage.getItem(
      "instructorViewMode"
    ) === "list"
      ? "list"
      : "card"
  );

  const [
    selectedInstructor,
    setSelectedInstructor,
  ] =
    useState<Instructor | null>(
      null
    );

  const subCategories =
    category === "전체"
      ? []
      : categoryMap[
          category
        ] ?? [];

  /* ========================================
     API에서 강사 데이터 가져오기
  ======================================== */

  useEffect(() => {
    const loadInstructors =
      async () => {
        try {
          setIsLoading(true);
          setLoadError("");

          const response =
            await fetch(
              "/api/instructors",
              {
                method:
                  "GET",

                cache:
                  "no-store",

                // ✅ [로그인 기능 추가]
                // HttpOnly 로그인 쿠키를 API 요청에 함께 전달
                credentials:
                  "include",
              }
            );

          if (
            !response.ok
          ) {
            throw new Error(
              `HTTP ${response.status}`
            );
          }

          const data =
            (await response.json()) as Instructor[];

          setInstructors(
            data
          );
        } catch (error) {
          console.error(
            "강사 데이터 조회 실패:",
            error
          );

          setLoadError(
            "강사 정보를 불러오지 못했습니다."
          );
        } finally {
          setIsLoading(
            false
          );
        }
      };

    loadInstructors();
  }, []);

  /* ========================================
     Events
  ======================================== */

  const handleCategoryChange = (
    value: string
  ) => {
    setCategory(value);
    setSubCategory(
      "전체"
    );
  };

  const handleSearch = () => {
    setSearchKeyword(
      keyword
    );
  };

  const handleViewModeChange = (
    value: ViewMode
  ) => {
    setViewMode(value);
    localStorage.setItem(
      "instructorViewMode",
      value
    );
  };

  const handleCloseModal =
    useCallback(() => {
      setSelectedInstructor(
        null
      );
    }, []);

  /* ========================================
     Filter / Sort
  ======================================== */

  const filteredInstructors =
    useMemo(() => {
      const result =
        instructors.filter(
          (instructor) => {

            const categoryMatch =
              category ===
                "전체" ||
              instructor.categories.includes(
                category
              );

            const subCategoryMatch =
              subCategory ===
                "전체" ||
              instructor.subCategories.includes(
                subCategory
              );

            // 체크했으면 KISIA 강의 이력이 1개 이상인 강사만 통과
            const kisiaMatch =
              !onlyKisia ||
              (
                instructor
                  .kisiaLectureHistories
                  ?.length ??
                0
              ) > 0;

            // 체크했으면 만족도 값이 있는 강사만 통과
            const satisfactionMatch =
              !onlySatisfaction ||
              Boolean(
                instructor
                  .satisfaction
                  ?.trim()
              );

            const targetKeyword =
              searchKeyword
                .trim()
                .toLowerCase();

            if (
              !targetKeyword
            ) {
              return (
                categoryMatch &&
                subCategoryMatch &&
                kisiaMatch &&
                satisfactionMatch
              );
            }

            let searchMatch =
              false;

            if (
              searchType ===
              "이름"
            ) {
              searchMatch =
                isSubsequence(
                  targetKeyword,
                  instructor.name
                );
            } else if (
              searchType ===
              "기업명"
            ) {
              searchMatch =
                instructor.company
                  .toLowerCase()
                  .includes(
                    targetKeyword
                  );
            } else if (
              searchType ===
              "강의분야"
            ) {
              searchMatch =
                instructor.topics.some(
                  (topic) =>
                    topic
                      .toLowerCase()
                      .includes(
                        targetKeyword
                      )
                );
            } else {
              searchMatch =
                isSubsequence(
                  targetKeyword,
                  instructor.name
                ) ||
                instructor.company
                  .toLowerCase()
                  .includes(
                    targetKeyword
                  ) ||
                instructor.department
                  .toLowerCase()
                  .includes(
                    targetKeyword
                  ) ||
                instructor.role
                  .toLowerCase()
                  .includes(
                    targetKeyword
                  ) ||
                instructor.topics.some(
                  (topic) =>
                    topic
                      .toLowerCase()
                      .includes(
                        targetKeyword
                      )
                ) ||

                // KISIA 강의 이력의 기간 / 강의 내용도 전체 검색에 포함
                instructor
                  .kisiaLectureHistories
                  ?.some(
                    (lecture) =>
                      (
                        lecture.period ??
                        ""
                      )
                        .toLowerCase()
                        .includes(
                          targetKeyword
                        ) ||
                      lecture.content
                        .toLowerCase()
                        .includes(
                          targetKeyword
                        )
                  ) === true;
            }

            return (
              categoryMatch &&
              subCategoryMatch &&
              kisiaMatch &&
              satisfactionMatch &&
              searchMatch
            );
          }
        );

      return [
        ...result,
      ].sort(
        (a, b) => {
          if (
            sort === "name"
          ) {
            return a.name.localeCompare(
              b.name,
              "ko"
            );
          }

          if (
            sort ===
            "company"
          ) {
            return a.company.localeCompare(
              b.company,
              "ko"
            );
          }

          if (
            sort ===
            "career"
          ) {
            return (
              b.career -
              a.career
            );
          }

          return 0;
        }
      );
    }, [
      instructors,
      category,
      subCategory,
      searchType,
      searchKeyword,
      sort,
      onlyKisia,
      onlySatisfaction,
    ]);

  return (
    <main className="min-h-screen bg-white px-4 sm:px-6">

      <div className="mx-auto max-w-7xl">

        {/* ========================================
            제목 + 검색
            가로 1280px, 세로 700px 이상인 화면에서만 상단 고정
            (모바일 / 낮은 화면에서는 같이 스크롤)
        ======================================== */}

        <div className="relative z-40 bg-white/95 pb-3 pt-5 lg:pb-5 lg:pt-8 [@media(min-width:1280px)_and_(min-height:700px)]:sticky [@media(min-width:1280px)_and_(min-height:700px)]:top-0 [@media(min-width:1280px)_and_(min-height:700px)]:backdrop-blur-sm">

          <MainHeader
            userEmail={
              userEmail
            }
            onLogout={
              onLogout
            }
          />

          <InstructorSearchFilters
            category={
              category
            }
            subCategory={
              subCategory
            }
            subCategories={
              subCategories
            }
            searchType={
              searchType
            }
            keyword={
              keyword
            }
            onlyKisia={
              onlyKisia
            }

            onlySatisfaction={
              onlySatisfaction
            }

            onCategoryChange={
              handleCategoryChange
            }
            onSubCategoryChange={
              setSubCategory
            }
            onSearchTypeChange={
              setSearchType
            }
            onKeywordChange={
              setKeyword
            }
            onOnlyKisiaChange={
              setOnlyKisia
            }
            onOnlySatisfactionChange={
              setOnlySatisfaction
            }
            onSearch={
              handleSearch
            }
          />

        </div>

        {/* ========================================
            Loading / Error
        ======================================== */}

        {isLoading && (
          <div className="flex h-64 items-center justify-center">
            <div className="flex flex-col items-center gap-4">

              {/* 로딩 스피너 */}
              <div
                className="
                  h-10
                  w-10
                  animate-spin
                  rounded-full
                  border-4
                  border-gray-200
                  border-t-[#00337B]
                "
              />

              <p className="text-sm text-gray-500">
                강사 정보를 불러오는 중입니다...
              </p>

            </div>
          </div>
        )}

        {!isLoading &&
          loadError && (
            <div className="flex h-64 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              {loadError}
            </div>
          )}

        {/* ========================================
            정상 데이터
        ======================================== */}

        {!isLoading &&
          !loadError && (
            <>

              <InstructorSortBar
                count={
                  filteredInstructors.length
                }
                sort={sort}
                onSortChange={
                  setSort
                }
                viewMode={viewMode}
                onViewModeChange={
                  handleViewModeChange
                }
              />

              {filteredInstructors.length >
              0 ? (
                viewMode === "list" ? (
                <InstructorList
                  instructors={
                    filteredInstructors
                  }
                  onOpen={
                    setSelectedInstructor
                  }
                />
                ) : (
                <section className="grid grid-cols-1 gap-5 pb-12 md:grid-cols-2 xl:grid-cols-3">

                  {filteredInstructors.map(
                    (
                      instructor
                    ) => (
                      <InstructorCard
                        key={
                          instructor.id
                        }
                        instructor={
                          instructor
                        }
                        onOpen={
                          setSelectedInstructor
                        }
                      />
                    )
                  )}

                </section>
                )
              ) : (
                <div className="flex h-60 items-center justify-center rounded-2xl bg-gray-50 text-gray-500">
                  검색 조건에 맞는 강사님이 없습니다.
                </div>
              )}

            </>
          )}

      </div>

      {/* ========================================
          Modal
      ======================================== */}

      {selectedInstructor && (
        <InstructorModal
          instructor={
            selectedInstructor
          }
          onClose={
            handleCloseModal
          }
        />
      )}

    </main>
  );
};

export default MainPage;