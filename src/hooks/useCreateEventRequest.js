
import { useMutation } from "@tanstack/react-query";
import { createEventRequest } from "../api/eventRequestsApi";

const useCreateEventRequest = () => {
  return useMutation({
    mutationFn: createEventRequest,
  });
};

export default useCreateEventRequest;
