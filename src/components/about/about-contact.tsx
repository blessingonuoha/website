"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslations } from "next-intl";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export function AboutContact() {
  const t = useTranslations("AboutUs");

  const contactInfo = [
    {
      icon: MapPin,
      title: t("contact.weAreHere.title"),
      content: t("contact.weAreHere.content"),
    },
    {
      icon: Phone,
      title: t("contact.callUs.title"),
      content: t("contact.callUs.content"),
    },
    {
      icon: Clock,
      title: t("contact.workingHours.title"),
      content: t("contact.workingHours.content"),
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t("contact.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/50">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-2">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{info.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed whitespace-pre-line">
                      {info.content}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-muted-foreground mb-6">
            {t("contact.description")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+237675840531"
              className="text-xl font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              {t("contact.phone")}
            </a>
            <span className="text-muted-foreground hidden sm:inline">|</span>
            <a
              href="mailto:sales@lightbraincm.com"
              className="text-xl font-semibold text-primary hover:text-primary/80 transition-colors flex items-center gap-2"
            >
              <Mail className="h-5 w-5" />
              sales@lightbraincm.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
