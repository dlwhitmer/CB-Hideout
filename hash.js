import bcrypt from "bcryptjs";

const run = async () => {
  const hash = await bcrypt.hash("JaceBlake042512!", 10);
  console.log(hash);
};

run();
