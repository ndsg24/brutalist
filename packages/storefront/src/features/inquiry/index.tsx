'use client';

import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

import { useDesign } from '@conce/storefront/shared/designs/scope';
import { coverPhotos, Photo } from '@conce/storefront/shared/ui/atoms/design-photo';
import { InquiryDialog } from '@conce/storefront/shared/ui/templates/inquiry-dialog';
import { Button } from '@conce/storefront/shared/ui/atoms/button';
import { InquiryForm } from './ui/organisms/inquiry-form';
import { InquiryReview } from './ui/organisms/inquiry-review';
import { InquiryHelp } from './ui/organisms/inquiry-help';
import {
  fields,
  flow,
  emptyInquiry,
  displayValue,
  type FormKind,
  type InquiryValues,
} from './forms';
import { inquirySchemas } from './validation';

const phone = '56999295569';
type Screen = 'whatsapp' | 'form' | 'review' | 'success' | 'failure' | 'help' | 'more' | 'privacy';

export function Inquiry({ intent, onClose }: { intent: string; onClose: () => void }) {
  const { t } = useTranslation('common');
  const design = useDesign();
  const [kind, setKind] = useState<FormKind>(
    intent === 'supplier' || intent === 'wholesale' ? intent : 'quick',
  );
  const [screen, setScreen] = useState<Screen>(
    intent === 'privacy' || intent === 'help' || intent === 'whatsapp' ? intent : 'form',
  );
  const inquirySubject = intent.startsWith('inquire:')
    ? t('inquiryPrefix') + intent.slice('inquire:'.length)
    : '';
  const form = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchemas[kind]),
    defaultValues: emptyInquiry,
  });
  const formDefinition = flow[kind];
  const formFields = fields[kind];
  const values = form.getValues();
  const screenTitles: Record<Screen, string> = {
    whatsapp: t('yourMessage'),
    form: t(formDefinition.title),
    review: t(formDefinition.review),
    success: t('requestReceived'),
    failure: t('unconfirmed'),
    help: t('beforeBuying'),
    more: t('moreQuestions'),
    privacy: t('yourDetails'),
  };

  const openForm = (nextKind: FormKind) => {
    form.clearErrors();
    setKind(nextKind);
    setScreen('form');
  };

  const whatsAppMessage = [
    t(formDefinition.title),
    inquirySubject,
    ...formFields
      .filter((field) => values[field.key])
      .map((field) => t(field.label) + ' · ' + displayValue(field, values[field.key], t)),
  ]
    .filter(Boolean)
    .join('\n');

  function renderScreen() {
    switch (screen) {
      case 'form':
        return (
          <InquiryForm
            kind={kind}
            inquirySubject={inquirySubject}
            openForm={openForm}
            onPrivacy={() => setScreen('privacy')}
            onReview={(valid) => {
              form.reset(valid);
              setScreen('review');
            }}
          />
        );
      case 'whatsapp':
        return (
          <div className="whatsapp-preview">
            <p>{t('inquiryPreview')}</p>
            <div>
              <small>{t('recipient')}</small>
              <p>{t('whatsappDraft')}</p>
            </div>
            <p>{t('demoInquiryNotice')}</p>
            <Button variant="primary" onClick={() => setScreen('success')}>
              {t('simulateWhatsApp')}
            </Button>
            <Button
              variant="secondary"
              className="inquiry-alt"
              onClick={() => openForm('wholesale')}
            >
              {t('addOrderDetails')}
            </Button>
            <Button variant="text" className="inquiry-link" onClick={() => openForm('quick')}>
              {t('requestCallback')}
            </Button>
          </div>
        );

      case 'review':
        return (
          <InquiryReview
            kind={kind}
            values={values}
            onEdit={() => setScreen('form')}
            onFailure={() => setScreen('failure')}
            onConfirm={() => setScreen('success')}
          />
        );
      case 'success':
        return (
          <>
            <p>{t('simulationNextSteps')}</p>
            <a
              className="primary"
              href={'https://wa.me/' + phone + '?text=' + encodeURIComponent(whatsAppMessage)}
              target="_blank"
              rel="noreferrer"
            >
              {t('openWhatsApp')}
            </a>
          </>
        );

      case 'failure':
        return (
          <>
            <p>{t('inquiryNotSent')}</p>
            <Button variant="primary" onClick={() => setScreen('success')}>
              {t('retry')}
            </Button>
          </>
        );

      case 'privacy':
        return (
          <>
            <p>{t('privacyDetails')}</p>
            <Button variant="secondary" onClick={() => setScreen('form')}>
              {t('back')}
            </Button>
          </>
        );

      case 'help':
      case 'more':
        return (
          <InquiryHelp
            more={screen === 'more'}
            openForm={openForm}
            onToggle={() => setScreen(screen === 'help' ? 'more' : 'help')}
          />
        );
    }
  }

  const eyebrow =
    screen === 'review'
      ? t('reviewEyebrow')
      : screen === 'help'
        ? t('helpEyebrow')
        : screen === 'whatsapp'
          ? 'WHATSAPP'
          : t(formDefinition.category);

  return (
    <FormProvider {...form}>
      <InquiryDialog
        title={screenTitles[screen]}
        eyebrow={eyebrow}
        closeLabel={t('closeWithCross')}
        kind={kind}
        screen={screen}
        onClose={onClose}
        rail={
          <>
            {design ? (
              <div className="rail-photo">
                <Photo name={coverPhotos[design]} sizes="(max-width: 700px) 1px, 380px" />
              </div>
            ) : (
              <picture className="rail-photo">
                <source
                  media="(min-width: 1600px) and (min-aspect-ratio: 21/9)"
                  srcSet={
                    kind === 'quick'
                      ? '/design/panoramic/campaign-800.webp 1x, /design/panoramic/campaign-1600.webp 2x'
                      : '/design/panoramic/inquiry-' + kind + '.webp'
                  }
                />
                <img alt="" src={formDefinition.image} decoding="async" />
              </picture>
            )}
            <strong>CONCE.OUTLET</strong>
            <p>{kind === 'supplier' ? t('supplierVisibilityHint') : t('minimumAndDelivery')}</p>
            <small>{t('cityCountry')}</small>
          </>
        }
      >
        {renderScreen()}
      </InquiryDialog>
    </FormProvider>
  );
}
