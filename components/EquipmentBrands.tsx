"use client"

import { motion } from "framer-motion"

const brands = [
  "Martin Audio",
  "D.A.S.",
  "Europodium",
  "DW",
  "Yamaha",
  "TAMA",
  "Mesa Boogie",
  "Ampeg",
  "Avid Profile",
  "Midas",
  "RAM Audio",
  "BSS",
]

export function EquipmentBrands() {
  return (
    <section className="py-12 bg-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Бренды оборудования
          </h2>
          <p className="text-muted-foreground">
            Мы работаем только с профессиональной техникой ведущих мировых производителей
          </p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {brands.map((brand, index) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-background rounded-lg p-4 text-center hover:shadow-md transition-shadow border"
            >
              <p className="font-medium text-sm">{brand}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


