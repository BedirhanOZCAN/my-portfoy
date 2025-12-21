import { motion } from "framer-motion";

const skills = [
  { name: "C#", level: "İleri", color: "border-purple-500" },
  { name: ".NET Framework", level: "Orta", color: "border-purple-400" },
  { name: "Python", level: "İleri", color: "border-yellow-500" },
  { name: "React & Next.js", level: "Orta", color: "border-cyan-500" },
  { name: "MSSQL & Supabase", level: "İleri", color: "border-blue-500" },
  { name: "JavaScript", level: "İleri", color: "border-yellow-300" },
  { name: "Tailwind CSS", level: "İleri", color: "border-cyan-400" },
  { name: "Veri Analizi", level: "Orta", color: "border-green-500" },
];

export default function Skills() {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-white mb-10 border-l-4 border-blue-500 pl-4">
          Teknoloji Yığınım
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`bg-gray-800/50 backdrop-blur-sm border p-4 rounded-xl text-center hover:bg-gray-800 transition ${skill.color}`}
            >
              <h3 className="text-white font-bold">{skill.name}</h3>
              <span className="text-xs text-gray-400">{skill.level}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
