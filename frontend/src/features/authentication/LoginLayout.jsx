import { motion } from "framer-motion";
import ImageContainer from "./ImageContainer";
import LoginInputs from "./LoginInputs";

function LoginLayout() {
  return (
    <motion.div
      className="grid min-h-screen grid-cols-[1.5fr_1fr]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <ImageContainer />
      <LoginInputs />
    </motion.div>
  );
}

export default LoginLayout;
