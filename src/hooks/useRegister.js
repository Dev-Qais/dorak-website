
import { useMutation } from "@tanstack/react-query";
import { registerAccount } from "../api/registerApi";
import useAuthStore from "../store/authStore";

const useRegister = () => {
  const login = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: registerAccount,

    onSuccess: (data) => {
      login({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        expiresIn: data.expiresIn,
      });
    },
  });
};

export default useRegister;
