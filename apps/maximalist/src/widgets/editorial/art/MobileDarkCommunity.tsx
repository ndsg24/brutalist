import { ReelPoster } from '../reel-poster';
import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgReelDWrrPwkAwvo = '/design/reel-dwrr-pwk-awvo-9a4d523151b73efb.webp';
const imgReelDWpQ2Zwj3Dv = '/design/campaign-640.webp';
const imgReelDXwyPcIxn3G = '/design/reel-dxwy-pc-ixn3g-d8d67fa6da9cacda.webp';
const imgReelDw7B5AgTs4 = '/design/collection-photo-ff53db7bd876758a.webp';
const imgReelDyGPBcdt = '/design/reel-dy-gpbcdt-b60a8adbd9bf77aa.webp';
const imgPlay = '/design/play-4fa760d513075478.svg';
const imgPlay1 = '/design/play1-1393364496b84f1a.svg';

function ReelsMaximalistMobile({ className }: { className?: string }) {
  return (
    <div
      className={className || 'e3d69c4e30'}
      data-figma="2052:53646"
      data-name="Reels / Maximalist / Mobile"
    >
      <ReelPoster
        className="e4d2c51488"
        reel="DWrrPwkAWVO"
        data-figma="2052:53647"
        data-name="Reel · DWrrPwkAWVO"
      >
        <img
          loading="lazy"
          decoding="async"
          alt=""
          className="ea179b8695"
          sizes="(max-width: 699px) 98vw, 480px"
          srcSet={`/design/reel-dwrr-pwk-awvo-9a4d523151b73efb-480.webp 480w, ${imgReelDWrrPwkAwvo} 1200w`}
          src={imgReelDWrrPwkAwvo}
        />
        <div className="e007c7d21e" data-figma="2052:53648" data-name="Play reel">
          <div className="e7b34be62d" data-figma="2052:53649" data-name="Play">
            <img alt="" className="e0b91ac6d0" src={imgPlay} />
          </div>
        </div>
      </ReelPoster>
      <ReelPoster
        className="e417919dd7"
        reel="DWpQ2zwj3Dv"
        data-figma="2052:53652"
        data-name="Reel · DWpQ2zwj3Dv"
      >
        <img
          loading="lazy"
          decoding="async"
          alt=""
          className="ea179b8695"
          src={imgReelDWpQ2Zwj3Dv}
        />
        <div className="e7b35c5c76" data-figma="2052:53653" data-name="Play reel">
          <div className="e05d5c17d2" data-figma="2052:53654" data-name="Play">
            <img alt="" className="e0b91ac6d0" src={imgPlay1} />
          </div>
        </div>
      </ReelPoster>
      <ReelPoster
        className="edcd6b9291"
        reel="DXwyPCIxn3g"
        data-figma="2052:53657"
        data-name="Reel · DXwyPCIxn3g"
      >
        <img
          loading="lazy"
          decoding="async"
          alt=""
          className="ea179b8695"
          sizes="(max-width: 699px) 42vw, 330px"
          srcSet={`/design/reel-dxwy-pc-ixn3g-d8d67fa6da9cacda-480.webp 480w, ${imgReelDXwyPcIxn3G} 1200w`}
          src={imgReelDXwyPcIxn3G}
        />
        <div className="e7b35c5c76" data-figma="2052:53658" data-name="Play reel">
          <div className="e05d5c17d2" data-figma="2052:53659" data-name="Play">
            <img alt="" className="e0b91ac6d0" src={imgPlay1} />
          </div>
        </div>
      </ReelPoster>
      <ReelPoster
        className="ecd9caa0d5"
        reel="DW7b-5agTs4"
        data-figma="2052:53662"
        data-name="Reel · DW7b-5agTs4"
      >
        <img
          loading="lazy"
          decoding="async"
          alt=""
          className="ea179b8695"
          sizes="(max-width: 699px) 42vw, 330px"
          srcSet={`/design/collection-photo-ff53db7bd876758a-480.webp 480w, ${imgReelDw7B5AgTs4} 1200w`}
          src={imgReelDw7B5AgTs4}
        />
        <div className="e7b35c5c76" data-figma="2052:53663" data-name="Play reel">
          <div className="e05d5c17d2" data-figma="2052:53664" data-name="Play">
            <img alt="" className="e0b91ac6d0" src={imgPlay1} />
          </div>
        </div>
      </ReelPoster>
      <ReelPoster
        className="e34efdba75"
        reel="DY-g_P-Bcdt"
        data-figma="2052:53667"
        data-name="Reel · DY-g_P-Bcdt"
      >
        <img
          loading="lazy"
          decoding="async"
          alt=""
          className="ea179b8695"
          sizes="(max-width: 699px) 42vw, 330px"
          srcSet={`/design/reel-dy-gpbcdt-b60a8adbd9bf77aa-480.webp 480w, ${imgReelDyGPBcdt} 1200w`}
          src={imgReelDyGPBcdt}
        />
        <div className="e7b35c5c76" data-figma="2052:53668" data-name="Play reel">
          <div className="e05d5c17d2" data-figma="2052:53669" data-name="Play">
            <img alt="" className="e0b91ac6d0" src={imgPlay1} />
          </div>
        </div>
      </ReelPoster>
    </div>
  );
}

export default function MobileDarkCommunity() {
  return (
    <div className="ea6a9103dd" data-figma="39:5659" data-name="Community / 300,000 people">
      <div
        className="e349ff6d1b"
        data-figma="2015:44217"
        data-name="Maximalist   ·   Community   /   Mobile"
      >
        <ReelsMaximalistMobile className="efd7c23c21" />
        <p className="e8ca95975e" data-figma="I2015:44217;2015:43853">
          <Copy message="joinCommunity" />
        </p>
        <p className="e9d9e73167" data-figma="I2015:44217;2015:43854" data-community-count="">
          +300.000
        </p>
        <p className="e1b83f9925" data-figma="I2015:44217;2015:43855">
          <Copy message="communityCount" />
        </p>
        <a
          data-press="secondary"
          className="e43f4c2e6d"
          href="https://instagram.com/conce.outlet"
          data-figma="I2015:44217;2015:43872"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Instagram"
        >
          <p className="e1bf797419" data-figma="I2015:44217;2015:43873">
            Instagram ↗
          </p>
        </a>
        <a
          data-press="secondary"
          className="e6a2770136"
          href="https://tiktok.com/@conceoutlet"
          data-figma="I2015:44217;2015:43875"
          target="_blank"
          rel="noopener noreferrer"
          data-name="TikTok"
        >
          <p className="e1bf797419" data-figma="I2015:44217;2015:43876">
            TikTok ↗
          </p>
        </a>
        <a
          data-press="secondary"
          className="eb86ed788a"
          href="https://facebook.com/conceoutlet"
          data-figma="I2015:44217;2015:43878"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Facebook"
        >
          <p className="e1bf797419" data-figma="I2015:44217;2015:43879">
            Facebook ↗
          </p>
        </a>
        <a
          className="eb781d75ee"
          href="https://www.instagram.com/conce.outlet/reels/"
          data-figma="I2015:44217;2053:53630"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Reels · @conce.outlet"
        >
          <p
            className="e3c35d5324"
            data-figma="I2015:44217;2053:53634"
          >{`Reels   /   @conce.outlet   ↗`}</p>
        </a>
      </div>
    </div>
  );
}
