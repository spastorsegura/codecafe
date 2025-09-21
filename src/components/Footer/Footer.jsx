import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPhone,
  FaTelegram,
  FaGoogle,
  FaFacebook,
} from "react-icons/fa";
import { FaMapLocation } from "react-icons/fa6";
import CreditCards from "../../assets/website/credit-cards.webp";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <div className=" bg-gradient-to-r from-primary to-primaryDark pt-12 pb-8 text-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* company details section */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              delay: 0.2,
              duration: 0.6,
            }}
            className=" space-y-6"
          >
            <h1 className=" text-3xl font-bold uppercase">Coders Cafe</h1>
            <p className=" text-sm max-w-[300px]">
              CodeCafé es un punto de encuentro para creativos, programadores y
              amantes del buen café. Un lugar donde la tecnología se fusiona con
              el sabor, creando un ambiente ideal para trabajar, aprender y
              conectar con otros apasionados.
            </p>
            <div className=" ">
              <p className=" flex items-center gap-2">
                <FaPhone />
                +1 (123) 456-7890
              </p>
              <p className=" flex items-center gap-2">
                <FaMapLocation />
                Av. Los Cafeteros 123, Miraflores, Lima – Perú
              </p>
            </div>
          </motion.div>
          {/* Footer Link section */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              delay: 0.4,
              duration: 0.6,
            }}
            className=" space-y-6"
          >
            <h1 className="text-3xl font-bold">Enlaces </h1>
            <div className=" grid grid-cols-2 gap-3">
              {/* first column section */}
              <div>
                <ul className=" space-y-2">
                  <li>Inicio</li>
                  <li>Nosotros</li>
                  <li>Contacto</li>
                  <li>Privacidad</li>
                </ul>
              </div>
              {/* second column section */}
              <div>
                <ul className=" space-y-2">
                  <li>Inicio</li>
                  <li>Nosotros</li>
                  <li>Contacto</li>
                  <li>Privacidad</li>
                </ul>
              </div>
            </div>
          </motion.div>
          {/* Social Links section */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              delay: 0.6,
              duration: 0.6,
            }}
            className="space-y-6"
          >
            <h1 className=" text-3xl font-bold">Síguenos</h1>
            <div className="flex items-center gap-3">
              <FaFacebook className="text-3xl hover:scale-105 duration-300" />
              <FaInstagram className="text-3xl hover:scale-105 duration-300" />
              <FaTelegram className="text-3xl hover:scale-105 duration-300" />
              <FaGoogle className="text-3xl hover:scale-105 duration-300" />
            </div>
            <div>
              <h1 className=" text-xl font-semibold mb-2">Métodos de pago</h1>
              <img src={CreditCards} alt="creadit cards" className="w-[80%]" />
            </div>
          </motion.div>
        </div>

        {/* copyright section */}
        <p className=" text-white text-center mt-8 pt-8 border-t-2 ">
          © 2024 CodeCafé. Hecho con ☕ y pasión.
        </p>
      </div>
    </div>
  );
};

export default Footer;
