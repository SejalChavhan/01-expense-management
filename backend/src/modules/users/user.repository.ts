import { User } from "./user.model";

export const userRepository = {
  findByEmail(email: string) {
    return User.findOne({ email }).select("+password");
  },

  findById(id: string) {
    return User.findById(id);
  },

  create(data: {
    name: string;
    email: string;
    password: string;
  }) {
    return User.create(data);
  }
};
