import axios from "axios";

export default async function callapi(
  path: string,
  method: string,
  data: any = null,
) {
  const JWTToken = localStorage.getItem("token");

  if (!JWTToken) {
    window.location.href = "/";
  }

  const BASE_URL = "https://resback.sampaarsh.cloud";

  if (method == "get") {
    const res = await axios.get(BASE_URL + path, {
      headers: {
        Authorization: `Bearer ${JWTToken}`,
        "Content-Type": "application/json",
      },
    });

    return await res.data;
  } else if (method == "post") {
    const res = await axios.post(BASE_URL + path, data, {
      headers: {
        Authorization: `Bearer ${JWTToken}`,
        "Content-Type": "application/json",
      },
    });

    return await res.data;
  } else if (method == "patch") {
    console.log(path)
    // console.log(data)
    const res = await axios.patch(BASE_URL + path, data, {
      headers: {
        Authorization: `Bearer ${JWTToken}`,
        "Content-Type": "application/json",
      },
    });

    return await res.data;
  } else if (method == "delete") {
    const res = await axios.delete(BASE_URL + path, {
      headers: {
        Authorization: `Bearer ${JWTToken}`,
        "Content-Type": "application/json",
      },
    });

    return await res.data;
  }
}
