import type { Instructor } from "../../types/instructor";

type InstructorListProps = {
  instructors: Instructor[];

  onOpen: (
    instructor: Instructor
  ) => void;
};

/* ========================================
   목록으로 보기
   한 줄에 한 명씩, 행을 누르면 상세 이력 모달
======================================== */

const InstructorList = ({
  instructors,
  onOpen,
}: InstructorListProps) => {
  return (
    <section className="mb-12 overflow-x-auto rounded-xl border border-gray-300">
      <table className="w-full min-w-[1080px] table-fixed text-left text-sm text-gray-800">
        <thead className="border-b border-gray-300 bg-slate-50 text-gray-700">
          <tr className="whitespace-nowrap">
            <th scope="col" className="w-[9%] px-4 py-3 font-bold">이름</th>
            <th scope="col" className="w-[16%] px-3 py-3 font-bold">소속</th>
            <th scope="col" className="w-[11%] px-3 py-3 font-bold">직책</th>
            <th scope="col" className="w-[12%] px-3 py-3 font-bold">연락처</th>
            <th scope="col" className="px-3 py-3 font-bold">이메일</th>
            <th scope="col" className="w-[16%] px-3 py-3 font-bold">대분류</th>
            <th scope="col" className="w-[8%] px-3 py-3 font-bold">KISIA 이력</th>
            <th scope="col" className="w-[7%] px-3 py-3 font-bold">만족도</th>
          </tr>
        </thead>

        <tbody>
          {instructors.map((instructor) => {
            const categories = instructor.categories.join(", ");
            const satisfaction = instructor.satisfaction?.trim();
            const kisiaCount =
              instructor.kisiaLectureHistories?.length ?? 0;

            return (
              <tr
                key={instructor.id}
                onClick={() => onOpen(instructor)}
                className="cursor-pointer border-b border-gray-200 transition last:border-b-0 hover:bg-[#F1F5FA]"
              >
                <td className="px-4 py-2.5">
                  {/* 키보드로도 열 수 있도록 이름은 버튼으로 처리 */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpen(instructor);
                    }}
                    title={instructor.name}
                    className="block max-w-full cursor-pointer truncate font-bold text-[#00337B] hover:underline"
                  >
                    {instructor.name}
                  </button>
                </td>

                <td className="truncate px-3 py-2.5" title={instructor.company}>
                  {instructor.company || "-"}
                </td>

                <td className="truncate px-3 py-2.5" title={instructor.role}>
                  {instructor.role || "-"}
                </td>

                <td className="truncate px-3 py-2.5" title={instructor.number}>
                  {instructor.number || "-"}
                </td>

                <td className="truncate px-3 py-2.5" title={instructor.email}>
                  {instructor.email || "-"}
                </td>

                <td className="truncate px-3 py-2.5" title={categories}>
                  {categories || "-"}
                </td>

                <td className="whitespace-nowrap px-3 py-2.5">
                  {kisiaCount > 0 ? `${kisiaCount}건` : "-"}
                </td>

                <td className="truncate px-3 py-2.5" title={satisfaction}>
                  {satisfaction || "-"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
};

export default InstructorList;