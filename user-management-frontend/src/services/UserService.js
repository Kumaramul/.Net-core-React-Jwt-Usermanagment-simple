import axios from "axios";
const USER_API_BASE_URL = "http://localhost:5086/api/User";

class UserService {
     saveUser(user) {
      return axios.post(USER_API_BASE_URL+"/register", user);
    }

     loginUser(user) {
      return axios.post(USER_API_BASE_URL+"/login", user);
    }
}

export default new UserService();
  