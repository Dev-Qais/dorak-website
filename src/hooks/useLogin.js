
import { useMutation } from "@tanstack/react-query";
import { loginAccount } from "../api/loginApi";
import useAuthStore from "../store/authStore";

const useLogin = () => {
  const login = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: loginAccount,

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

export default useLogin;
