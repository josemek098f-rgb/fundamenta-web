import { useState } from 'react';
import { Form, Input, Button } from 'antd';
import { ArrowUpRight } from 'lucide-react';

export default function ContactoPage() {
  const [form] = Form.useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onFinish = (values: any) => {
    setIsSubmitting(true);
    setTimeout(() => {
      console.log('Mensaje enviado:', values);
      form.resetFields();
      setIsSubmitting(false);
      alert('¡Gracias por tu mensaje! Nos conectaremos a la brevedad.');
    }, 800);
  };

  return (
    <div className="w-full relative bg-brand-navy min-h-screen pt-20 flex flex-col items-center">
      
      {/* Background Map taking 100% with overlay */}
      <div className="absolute inset-0 z-0 h-full w-full pointer-events-none mt-20">
        <iframe 
          title="Ubicación"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1544.8214241686255!2d-65.22191899999999!3d-26.8325669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225c6ef329453f%3A0x3a39ddc230ccf070!2sMiguel%20Lillo%20365%2CT4000%20San%20Miguel%20de%20Tucum%C3%A1n!5e0!3m2!1ses-419!2sar!4vX!5m2!1ses-419!2sar" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: 'grayscale(100%) invert(90%) hue-rotate(180deg) brightness(95%) contrast(110%)' }} 
          loading="lazy" 
        ></iframe>
      </div>
      
      <div className="absolute inset-0 z-10 bg-gradient-to-t md:bg-gradient-to-r from-brand-navy via-brand-navy/90 to-transparent mt-20"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-20 flex-1 flex flex-col md:flex-row pb-24 pt-12 md:pt-24 gap-12 lg:gap-24">
        
        {/* Left Typography Side */}
        <div className="w-full md:w-1/2 flex flex-col justify-center animate-fade-up">
           <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-sora text-white leading-none tracking-tighter mb-8">
             HABLEMOS DE <br/><span className="text-brand-blue">ESTRUCTURA.</span>
           </h1>
           <p className="text-gray-400 text-lg md:text-xl font-light mb-12 max-w-md leading-relaxed">
             Estamos listos para aportar el rigor técnico que su próximo gran desafío constructivo requiere.
           </p>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-white w-full max-w-lg border-t border-white/10 pt-8">
             <div className="group hidden sm:block hover:-translate-y-1 transition-transform">
               <h4 className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-2 flex items-center gap-1">Visítanos <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /></h4>
               <p className="text-sm font-light text-gray-300">Miguel Lillo 365 Local 11 <br/>SM de Tucumán, T4000</p>
             </div>
             <div className="group hover:-translate-y-1 transition-transform">
               <h4 className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-2 flex items-center gap-1">Llámanos <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /></h4>
               <p className="text-sm font-light text-gray-300">0381 4246787 <br/>+54 9 381 549 4193</p>
             </div>
             <div className="group hover:-translate-y-1 transition-transform sm:col-span-2">
               <h4 className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-2 flex items-center gap-1">Escríbenos <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /></h4>
               <p className="text-sm font-light text-gray-300">directorio@fundamentaing.com <br/>rrm@fundamentaing.com</p>
             </div>
           </div>
        </div>

        {/* Right Glassmorphism Form Side */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end animate-fade-up" style={{ animationDelay: '200ms' }}>
          <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-10 shadow-2xl rounded-sm">
             <h3 className="text-2xl font-bold font-sora text-white mb-2">Ingresa tu consulta</h3>
             <p className="text-brand-muted text-sm mb-8">Completá el formulario y un especialista te contactará.</p>
             
             <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                className="pro-contact-form"
             >
                <Form.Item 
                  name="name" 
                  rules={[{ required: true, message: 'Requerido.' }]}
                >
                  <Input size="large" className="bg-white/5 border-none border-b border-white/20 !rounded-none shadow-none text-white focus:bg-white/10 placeholder-gray-500 h-14 font-light text-base" placeholder="Nombre completo" />
                </Form.Item>

                <Form.Item 
                  name="email" 
                  rules={[
                    { required: true, message: 'Requerido.' },
                    { type: 'email', message: 'Email inválido.' }
                  ]}
                >
                  <Input size="large" className="bg-white/5 border-none border-b border-white/20 !rounded-none shadow-none text-white focus:bg-white/10 placeholder-gray-500 h-14 font-light text-base" placeholder="Correo electrónico" />
                </Form.Item>

                <Form.Item 
                  name="message" 
                  rules={[{ required: true, message: 'Requerido.' }]}
                >
                  <Input.TextArea rows={4} className="bg-white/5 border-none border-b border-white/20 !rounded-none shadow-none text-white focus:bg-white/10 placeholder-gray-500 font-light text-base pt-4" placeholder="Detalle de tu proyecto..." />
                </Form.Item>

                <Form.Item className="mb-0 mt-10">
                  <Button 
                    type="primary" 
                    htmlType="submit" 
                    size="large" 
                    block 
                    loading={isSubmitting}
                    className="h-14 font-bold text-sm tracking-widest uppercase bg-brand-blue text-brand-dark border-0 hover:!bg-white hover:!text-brand-navy rounded-sm"
                  >
                    Enviar Mensaje
                  </Button>
                </Form.Item>
             </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
