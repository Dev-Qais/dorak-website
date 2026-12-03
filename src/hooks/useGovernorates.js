
import { useQuery } from "@tanstack/react-query";
import { getGovernorates } from "../api/governoratesApi";

const useGovernorates = () => {
  return useQuery({
    queryKey: ["governorates"],
    queryFn: getGovernorates,
    select: (data) => data.filter((governorate) => governorate.isActive),
  });
};

export default useGovernorates;
