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

export default function MobileDarkQuestions() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e17db8132b" data-figma="39:5690" data-name="Frequently asked questions">
      <div
        className="e446aaeccd"
        data-figma="2020:43296"
        data-name="Maximalist   ·   Help   /   Mobile"
      >
        <p className="edc40ad777" data-figma="I2020:43296;2020:43008">
          <Copy message="beforeBuying" />
        </p>
        <button
          data-press="primary"
          className="e9b30c3458"
          data-figma="I2020:43296;2020:43009"
          data-name="Store / V2 / Collection / Help"
          aria-label={translate('helpLink')}
          type="button"
          data-action="help"
        >
          <p className="ea58ec3c60" data-figma="I2020:43296;2020:43010">
            <Copy message="help" />
          </p>
        </button>
        <button
          className="ee5175a403"
          data-figma="I2020:43296;2020:43012"
          data-name="Question / 0"
          aria-label={translate('minimumSummary')}
          type="button"
          data-action="help"
        >
          <div className="e3c08f5009" data-figma="I2020:43296;2020:43013" data-name="Rule" />
          <p className="ebd7820978" data-figma="I2020:43296;2020:43014">
            <Copy message="minimumQuestion" />
          </p>
          <p className="eb99b86743" data-figma="I2020:43296;2020:43015">
            ↗
          </p>
          <p className="ef11a11306" data-figma="I2020:43296;2020:43016">
            <Copy message="minimumAnswer" />
          </p>
        </button>
        <button
          className="ee9b5b7497"
          data-figma="I2020:43296;2020:43018"
          data-name="Question / 1"
          aria-label={translate('sizesSummary')}
          type="button"
          data-action="help"
        >
          <div className="e3c08f5009" data-figma="I2020:43296;2020:43019" data-name="Rule" />
          <p className="ebd7820978" data-figma="I2020:43296;2020:43020">
            <Copy message="sizesQuestion" />
          </p>
          <p className="eb99b86743" data-figma="I2020:43296;2020:43021">
            ↗
          </p>
          <p className="e65c6c77b3" data-figma="I2020:43296;2020:43022">
            <Copy message="sizesAnswer" />
          </p>
          <WhiteWhatsAppMark className="e4e44f48d1" />
        </button>
        <button
          className="eff9360c3c"
          data-figma="I2020:43296;2020:43024"
          data-name="Question / 2"
          aria-label={translate('deliverySummary')}
          type="button"
          data-action="help"
        >
          <div className="e3c08f5009" data-figma="I2020:43296;2020:43025" data-name="Rule" />
          <p className="ebd7820978" data-figma="I2020:43296;2020:43026">
            <Copy message="deliveryQuestion" />
          </p>
          <p className="eb99b86743" data-figma="I2020:43296;2020:43027">
            ↗
          </p>
          <p className="ef11a11306" data-figma="I2020:43296;2020:43028">
            <Copy message="deliveryAnswer" />
          </p>
        </button>
      </div>
    </div>
  );
}
