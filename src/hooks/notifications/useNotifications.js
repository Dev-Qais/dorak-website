
import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "../../api/notifications/getNotifications";

function useNotifications(params = {}, enabled = true) {
  return useQuery({
    queryKey: ["notifications", params],
    queryFn: () => getNotifications(params),
    enabled,
  });
}

export default useNotifications;
