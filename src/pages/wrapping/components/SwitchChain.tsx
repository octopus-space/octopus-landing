import { useModel } from "umi";
import TokenIcon from "@/components/TokenIcon";
import { Button, Tag, Tooltip, message, theme } from "antd";
import switchIcon from "@/assets/switch.svg";

const METAID_BRIDGE_URL = "https://metaid.market/bridge";

export default () => {
    const {
        token: { colorBgBase, borderRadius },
    } = theme.useToken();
    const {
        fromChain,
        toChain,
    } = useModel("wrapping");

    const notifySunsetRedeemOnly = () => {
        message.info({
            content: (
                <span>
                    Octopus Bridge is in redeem-only sunset mode (MVC → BTC). For BTC → MVC bridging (MBTC &amp; MRC20), please use{" "}
                    <a href={METAID_BRIDGE_URL} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
                        metaid.market/bridge
                    </a>
                    .
                </span>
            ),
            duration: 5,
        });
    };

    return <div className="chains">
        <div className="from chain">
            <div className="label">From (Redeem Only)</div>
            <Button
                type="text"
                className="selectWrap"
                style={{ background: colorBgBase, borderRadius, cursor: "default" }}
                onClick={notifySunsetRedeemOnly}
            >
                <div style={{ display: "flex", alignItems: "center" }}>
                    <TokenIcon
                        size={30}
                        src={fromChain.icon}
                        symbol={fromChain.label}
                    />
                    <span style={{ margin: "0 10px 0 5px", position: "relative" }}>
                        {fromChain.label}
                        {fromChain.key !== "btc" && <Tag bordered={false} style={{ borderRadius: 6, fontSize: 8, lineHeight: "12px", position: "absolute", left: 0, bottom: -12, color: "#F7931A", background: "rgba(247, 147, 26, 0.2)" }}>Bitcoin sidechain</Tag>}
                    </span>
                </div>
            </Button>
        </div>
        <Tooltip title="Redeem-only mode (MVC → BTC). Use metaid.market/bridge for BTC → MVC.">
            <img
                src={switchIcon}
                alt="Redeem only"
                className="switchIcon"
                style={{ opacity: 0.45, cursor: "not-allowed" }}
                onClick={notifySunsetRedeemOnly}
            />
        </Tooltip>
        <div className="to chain">
            <div className="label">To</div>
            <Button
                type="text"
                className="selectWrap"
                style={{ background: colorBgBase, borderRadius, cursor: "default" }}
                onClick={notifySunsetRedeemOnly}
            >
                <div style={{ display: "flex", alignItems: "center" }}>
                    <TokenIcon
                        size={30}
                        src={toChain.icon}
                        symbol={toChain.label}
                    />
                    <span style={{ margin: "0 10px 0 5px", position: "relative" }}>
                        {toChain.label}
                        {toChain.key !== "btc" && <Tag bordered={false} style={{ borderRadius: 6, fontSize: 8, lineHeight: "12px", position: "absolute", left: 0, bottom: -12, color: "#F7931A", background: "rgba(247, 147, 26, 0.2)" }}>Bitcoin sidechain</Tag>}
                    </span>
                </div>
            </Button>
        </div>
    </div>
}