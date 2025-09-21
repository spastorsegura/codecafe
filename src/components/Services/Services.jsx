import { motion } from "framer-motion";
import Coffee1 from "../../assets/coffee/coffee1.png";
import Coffee3 from "../../assets/coffee/coffee3.png";

const servicesData = [
  {
    id: 1,
    image: Coffee1,
    title: "Café Negro",
    subtitle:
      "El clásico de siempre. Puro, intenso y sin distracciones. Ideal para quienes disfrutan la fuerza real del café sin añadidos.",
  },
  {
    id: 2,
    image: Coffee3,
    title: "Café Caliente",
    subtitle:
      "Suaves notas de cacao y caramelo envuelven tu paladar en cada sorbo caliente. Perfecto para acompañar una buena charla o un momento de inspiración.",
  },
  {
    id: 3,
    image: Coffee1,
    title: "Café Frío",
    subtitle:
      "Refrescante y energético. Nuestro café frío combina intensidad y frescura, ideal para días soleados o para cuando necesitas recargar energías en cualquier momento.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 10,
      ease: "easeInOut",
    },
  },
};

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.6,
      staggerChildren: 0.4,
    },
  },
};

const Services = () => {
  return (
    <div className=" container my-16 space-y-4 mx-auto">
      {/* header section */}
      <div className=" text-center max-w-lg mx-auto space-y-2">
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 10,
            delay: 0.2,
          }}
          className=" text-3xl font-bold text-lightGray"
        >
          Café Fresco <span className=" text-primary">y Delicioso</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 10,
            delay: 0.6,
          }}
          className=" text-sm opacity-50"
        >
          Nuestro café proviene de caficultores locales que cultivan con
          dedicación en tierras altas. Cada grano es seleccionado y tostado
          artesanalmente para ofrecerte una taza fresca, balanceada y con
          sabores que despiertan los sentidos.
        </motion.p>
      </div>
      {/* card section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView={"visible"}
        viewport={{ once: true, amount: 0.2  }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full"
      >
        {servicesData.map((service) => (
          <motion.div
            key={service.id}
            variants={cardVariants}
            className="text-center p-4 space-y-6 w-full"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-auto object-cover mx-auto img-shadow2 hover:scale-105 duration-300 cursor-pointer"
            />
            <h1 className=" text-2xl font-bold text-primary">
              {service.title}
            </h1>
            <p className=" text-darkGray">{service.subtitle}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Services;
