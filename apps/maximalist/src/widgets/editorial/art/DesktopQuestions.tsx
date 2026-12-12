import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgWhatsapp = '/design/whatsapp-929cece2c717cb83.svg';

function MaximalistHelpDesktop({ className }: { className?: string }) {
  const { t: translate } = useTranslation('common');

  return (
    <div
      className={className || 'e00e168ea9'}
      data-figma="2020:42976"
      data-name="Maximalist   ·   Help   /   Desktop"
    >
      <p className="ead25636b6" data-figma="2020:42978">
        <Copy message="beforeBuying" />
      </p>
      <button
        data-press="primary"
        className="eda73518b7"
        data-figma="2020:42980"
        data-name="Store / V2 / Collection / Help"
        aria-label={translate('helpLink')}
        type="button"
        data-action="help"
      >
        <p className="e004bdaa4d" data-figma="2020:42981">
          <Copy message="help" />
        </p>
      </button>
      <button
        className="ebd094fa10"
        data-figma="2020:42989"
        data-name="Question / 0"
        aria-label={translate('minimumSummary')}
        type="button"
        data-action="help"
      >
        <div className="e041673b36" data-figma="2020:42990" data-name="Rule" />
        <p className="e2afb0c5bd" data-figma="2020:42991">
          <Copy message="minimumQuestion" />
        </p>
        <p className="e120843903" data-figma="2020:42992">
          ↗
        </p>
        <p className="ecaa135cd7" data-figma="2020:42993">
          <Copy message="minimumAnswer" />
        </p>
      </button>
      <button
        className="eaddbe48b4"
        data-figma="2020:42995"
        data-name="Question / 1"
        aria-label={translate('sizesSummary')}
        type="button"
        data-action="help"
      >
        <div className="e041673b36" data-figma="2020:42996" data-name="Rule" />
        <p className="e2afb0c5bd" data-figma="2020:42997">
          <Copy message="sizesQuestion" />
        </p>
        <p className="e120843903" data-figma="2020:42998">
          ↗
        </p>
        <p className="eef4fb8a23" data-figma="2020:42999">
          <Copy message="sizesAnswer" />
        </p>
        <div
          className="ebddf2ef07"
          data-figma="2056:58790"
          data-name="Glyph / whatsapp · 2020:42999"
        >
          <div className="e053bd38fd" data-figma="I2056:58790;2052:53608" data-name="whatsapp">
            <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
          </div>
        </div>
      </button>
      <button
        className="e71d2fecc9"
        data-figma="2020:43001"
        data-name="Question / 2"
        aria-label={translate('deliverySummary')}
        type="button"
        data-action="help"
      >
        <div className="e041673b36" data-figma="2020:43002" data-name="Rule" />
        <p className="e2afb0c5bd" data-figma="2020:43003">
          <Copy message="deliveryQuestion" />
        </p>
        <p className="e120843903" data-figma="2020:43004">
          ↗
        </p>
        <p className="ecaa135cd7" data-figma="2020:43005">
          <Copy message="deliveryAnswer" />
        </p>
      </button>
    </div>
  );
}

export default function DesktopQuestions() {
  return (
    <div className="e732c69db5" data-figma="13:270" data-name="Frequently asked questions">
      <MaximalistHelpDesktop className="e3fcbf8ce4" />
    </div>
  );
}
