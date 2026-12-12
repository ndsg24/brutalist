import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgWhatsapp = '/design/whatsapp-0b0c34a1ba03e265.svg';

function WhiteWhatsAppMark({ className }: { className?: string }) {
  return (
    <div
      className={className || 'edea9107c4'}
      data-figma="2052:53607"
      data-name="Social / whatsapp / white"
    >
      <div className="ecd52cc90c" data-figma="2052:53608" data-name="whatsapp">
        <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
      </div>
    </div>
  );
}

export default function DesktopDarkQuestions() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e17db8132b" data-figma="39:5567" data-name="Frequently asked questions">
      <div
        className="e3fcbf8ce4"
        data-figma="2020:43277"
        data-name="Maximalist   ·   Help   /   Desktop"
      >
        <p className="ead25636b6" data-figma="I2020:43277;2020:42978">
          <Copy message="beforeBuying" />
        </p>
        <button
          data-press="primary"
          className="eda73518b7"
          data-figma="I2020:43277;2020:42980"
          data-name="Store / V2 / Collection / Help"
          aria-label={translate('helpLink')}
          type="button"
          data-action="help"
        >
          <p className="e004bdaa4d" data-figma="I2020:43277;2020:42981">
            <Copy message="help" />
          </p>
        </button>
        <button
          className="ebd094fa10"
          data-figma="I2020:43277;2020:42989"
          data-name="Question / 0"
          aria-label={translate('minimumSummary')}
          type="button"
          data-action="help"
        >
          <div className="e041673b36" data-figma="I2020:43277;2020:42990" data-name="Rule" />
          <p className="e2afb0c5bd" data-figma="I2020:43277;2020:42991">
            <Copy message="minimumQuestion" />
          </p>
          <p className="e120843903" data-figma="I2020:43277;2020:42992">
            ↗
          </p>
          <p className="ecaa135cd7" data-figma="I2020:43277;2020:42993">
            <Copy message="minimumAnswer" />
          </p>
        </button>
        <button
          className="eaddbe48b4"
          data-figma="I2020:43277;2020:42995"
          data-name="Question / 1"
          aria-label={translate('sizesSummary')}
          type="button"
          data-action="help"
        >
          <div className="e041673b36" data-figma="I2020:43277;2020:42996" data-name="Rule" />
          <p className="e2afb0c5bd" data-figma="I2020:43277;2020:42997">
            <Copy message="sizesQuestion" />
          </p>
          <p className="e120843903" data-figma="I2020:43277;2020:42998">
            ↗
          </p>
          <p className="eef4fb8a23" data-figma="I2020:43277;2020:42999">
            <Copy message="sizesAnswer" />
          </p>
          <WhiteWhatsAppMark className="ebddf2ef07" />
        </button>
        <button
          className="e71d2fecc9"
          data-figma="I2020:43277;2020:43001"
          data-name="Question / 2"
          aria-label={translate('deliverySummary')}
          type="button"
          data-action="help"
        >
          <div className="e041673b36" data-figma="I2020:43277;2020:43002" data-name="Rule" />
          <p className="e2afb0c5bd" data-figma="I2020:43277;2020:43003">
            <Copy message="deliveryQuestion" />
          </p>
          <p className="e120843903" data-figma="I2020:43277;2020:43004">
            ↗
          </p>
          <p className="ecaa135cd7" data-figma="I2020:43277;2020:43005">
            <Copy message="deliveryAnswer" />
          </p>
        </button>
      </div>
    </div>
  );
}
