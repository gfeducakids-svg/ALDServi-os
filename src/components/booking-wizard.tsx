
'use client';

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Service } from '@/lib/data';
import { AnimatePresence, motion } from 'framer-motion';
import { OrderConfirmationCard } from './ui/order-confirmation-card';

const bookingSchema = z.object({
  name: z.string().min(2, { message: 'O nome deve ter pelo menos 2 caracteres.' }),
  paymentMethod: z.enum(['pix', 'credit_card', 'boleto'], {
    required_error: 'Selecione um método de pagamento.',
  }),
  additionalInfo: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

interface BookingWizardProps {
  service: Service;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  hideAdditionalInfo?: boolean;
}

export function BookingWizard({ service, isOpen, onOpenChange, hideAdditionalInfo = false }: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<BookingFormValues>>({});
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false);

  const methods = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: formData,
  });
  const {
    handleSubmit,
    register,
    trigger,
    getValues,
    formState: { errors },
  } = methods;

  const maxSteps = hideAdditionalInfo ? 2 : 3;

  const nextStep = async () => {
    let fields: ('name' | 'paymentMethod')[] = [];
    if (step === 1) fields = ['name'];
    if (step === 2) fields = ['paymentMethod'];

    const isValid = await trigger(fields);
    if (isValid) {
      if (step === maxSteps) {
        // If it's the last step, submit the form
        handleSubmit(onSubmit)();
      } else {
        setFormData((prev) => ({ ...prev, ...getValues() }));
        setStep((prev) => prev + 1);
      }
    }
  };

  const prevStep = () => {
    setFormData((prev) => ({ ...prev, ...getValues() }));
    setStep((prev) => prev - 1);
  };

  const onSubmit = (data: BookingFormValues) => {
    setFormData(data);
    setIsOrderConfirmed(true);
  };
  
  const handleGoToWhatsApp = () => {
    const message = `Olá! Gostaria de confirmar meu pedido para o serviço "${service.name}".\n\nNome: ${formData.name}\nMétodo de Pagamento: ${formData.paymentMethod}\nInformações Adicionais: ${formData.additionalInfo || 'Nenhuma'}`;
    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleClose = (open: boolean) => {
    if (!open) {
      setTimeout(() => {
        setStep(1);
        setIsOrderConfirmed(false);
        setFormData({});
        methods.reset();
      }, 300);
    }
    onOpenChange(open);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <h3 className="text-lg font-medium mb-4">Qual seu nome?</h3>
            <Input {...register('name')} placeholder="Seu nome completo" className="w-full" />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <h3 className="text-lg font-medium mb-4">Método de Pagamento</h3>
            <RadioGroup {...register('paymentMethod')} onValueChange={(value) => methods.setValue('paymentMethod', value as any)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pix" id="pix" />
                <Label htmlFor="pix">PIX</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="credit_card" id="credit_card" />
                <Label htmlFor="credit_card">Cartão de Crédito</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="boleto" id="boleto" />
                <Label htmlFor="boleto">Boleto</Label>
              </div>
            </RadioGroup>
            {errors.paymentMethod && <p className="text-red-500 text-sm mt-1">{errors.paymentMethod.message}</p>}
          </motion.div>
        );
      case 3:
         if (hideAdditionalInfo) return null;
        return (
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <h3 className="text-lg font-medium mb-4">Informações adicionais sobre o seu pedido</h3>
            <Textarea {...register('additionalInfo')} placeholder="Deixe aqui qualquer observação..." />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <AnimatePresence mode="wait">
          {isOrderConfirmed ? (
             <motion.div key="confirmation" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <OrderConfirmationCard
                    orderId={`#${Math.floor(Math.random() * 90000) + 10000}`}
                    paymentMethod={formData.paymentMethod?.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase()) || ''}
                    dateTime={format(new Date(), "dd/MM/yyyy HH:mm")}
                    totalAmount={service.price}
                    onGoToAccount={handleGoToWhatsApp}
                    title="Pedido Confirmado!"
                    buttonText="Finalizar no WhatsApp"
                />
            </motion.div>
          ) : (
            <motion.div key="wizard">
              <DialogHeader>
                <DialogTitle>Configurações para "{service.name}"</DialogTitle>
              </DialogHeader>
              <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
                  <div className="relative min-h-[120px]">
                    <AnimatePresence mode="wait">
                      {renderStep()}
                    </AnimatePresence>
                  </div>
                  <div className="flex justify-between mt-4">
                    {step > 1 && (
                      <Button type="button" variant="outline" onClick={prevStep}>
                        Voltar
                      </Button>
                    )}
                    {step < maxSteps && (
                      <Button type="button" onClick={nextStep} className="ml-auto">
                        Próximo
                      </Button>
                    )}
                    {step === maxSteps && (
                      <Button type="button" onClick={nextStep} className="ml-auto">
                        Confirmar Pedido
                      </Button>
                    )}
                  </div>
                </form>
              </FormProvider>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
