"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { motion } from "framer-motion"

const faqs = [
  {
    question: "Как оформить заказ?",
    answer: "Вы можете связаться с нами по телефону, отправить заявку через форму на сайте или заказать обратный звонок. Наши менеджеры помогут подобрать необходимое оборудование и рассчитают стоимость.",
  },
  {
    question: "Какой срок аренды оборудования?",
    answer: "Срок аренды зависит от вашего мероприятия. Мы работаем как на однодневные события, так и на длительные проекты. Минимальный срок аренды - 1 день.",
  },
  {
    question: "Доставляете ли вы оборудование?",
    answer: "Да, мы доставляем оборудование на место проведения мероприятия. Доставка и монтаж могут быть включены в комплексные услуги или оплачиваются отдельно.",
  },
  {
    question: "Какие гарантии вы предоставляете?",
    answer: "Мы гарантируем качественное оборудование, профессиональный монтаж и техническое сопровождение на всем протяжении мероприятия. Все оборудование проходит проверку перед отправкой.",
  },
  {
    question: "Можно ли посмотреть оборудование перед арендой?",
    answer: "Да, вы можете приехать к нам на склад для осмотра оборудования. Предварительно свяжитесь с нами для согласования времени визита.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Часто задаваемые вопросы
          </h2>
          <p className="text-muted-foreground text-lg">
            Ответы на популярные вопросы о наших услугах
          </p>
        </motion.div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <AccordionItem value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  )
}


