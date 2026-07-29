import { Zap, ShieldCheck, Wallet } from "lucide-react";

const features = [
  {
    title: "ส่งสินค้าเร็ว",
    description: "ระบบจัดส่งสินค้าอัตโนมัติ หลังชำระเงินสำเร็จ",
    icon: Zap,
  },
  {
    title: "ปลอดภัย",
    description: "ระบบสมาชิกและการจัดการข้อมูลอย่างปลอดภัย",
    icon: ShieldCheck,
  },
  {
    title: "เติมเงินง่าย",
    description: "รองรับระบบเติมเงินและใช้งานสะดวก",
    icon: Wallet,
  },
];

export default function Features() {
  return (
    <section className="px-3 py-12">
      <div className="mx-auto max-w-5xl">
        <h2
          className="
          text-center
          text-2xl
          font-semibold
        "
        >
          ทำไมต้อง FiwShop?
        </h2>

        <div
          className="
          mt-8
          grid
          gap-5
          sm:grid-cols-3
        "
        >
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="
                  group
                  rounded-xl
                  border
                  p-6
                  text-center
                  bg-background
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-primary/50
                  hover:shadow-lg
                "
              >
                <Icon
                  className="
                    mx-auto
                    h-8
                    w-8
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  "
                />

                <h3
                  className="
                  mt-4
                  font-semibold
                "
                >
                  {item.title}
                </h3>

                <p
                  className="
                  mt-2
                  text-sm
                  text-muted-foreground
                "
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
