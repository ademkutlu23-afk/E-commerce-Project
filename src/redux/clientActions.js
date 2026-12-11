import api from "../api/axiosInstance.js";

export function setUser(user) {
  return { type: "SET_USER", payload: user };
}

export function setAddressList(addressList) {
  return { type: "SET_ADDRESS_LIST", payload: addressList };
}

export function setCreditCards(creditCards) {
  return { type: "SET_CREDIT_CARDS", payload: creditCards };
}

export function setTheme(theme) {
  return { type: "SET_THEME", payload: theme };
}

export function setLanguage(language) {
  return { type: "SET_LANGUAGE", payload: language };
}

export function setRoles(roles) {
  return { type: "SET_ROLES", payload: roles };
}

let rolesRequest;

export function loginUser(email, password, rememberMe) {
  return async (dispatch) => {
    const { data } = await api.post("/login", { email, password });
    const { token, ...user } = data;

    if (rememberMe && token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }

    dispatch(setUser({ ...user, email: user.email || email }));
  };
}

export function fetchRoles() {
  return async (dispatch, getState) => {
    const { roles } = getState().client;
    if (roles.length > 0) return roles;

    rolesRequest ??= api.get("/roles").then(({ data }) => {
      dispatch(setRoles(data));
      return data;
    }).finally(() => {
      rolesRequest = undefined;
    });

    return rolesRequest;
  };
}
