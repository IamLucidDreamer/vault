import Button from "@/components/atoms/Button";
import Divider from "@/components/atoms/Divider";
import Typography from "@/components/atoms/Typography";
import MetaBlock from "@/components/molecules/MetaBlock";
import { Asset } from "@/data/assets";
import { CaretRightIcon, CheckIcon, PlusCircleIcon } from "@phosphor-icons/react";
import clsx from "clsx";

interface FundCardProps {
  asset: Asset;
  isSelected?: boolean;
  onToggle?: (asset: Asset) => void;
  disabled?: boolean;
}

function FundCard({ asset, isSelected = false, onToggle, disabled = false }: FundCardProps) {
  return (
    <div className={clsx(
      "rounded-xl p-5 shadow-card transition-colors border flex items-center justify-between gap-2 bg-surface-primary",
      isSelected
        ? "border-brand-primary"
        : "border-transparent"
    )}>
      {/* Title row */}
      <div className="w-full">
        <div className="flex flex-col mb-5">
          <div className="flex items-center justify-start gap-2">
            <Typography size="lg" weight="medium" color={"success"}>
              {asset.name}
            </Typography>
            <Typography size="md" color="success" as="span">
              <CaretRightIcon size={18} />
            </Typography>
          </div>
          <Typography size="md" color="secondary" className="mt-1">
            {asset.instrument}
          </Typography>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <MetaBlock label="Ticker" value={asset.ticker} />
          <Divider orientation="vertical" />
          <MetaBlock label="Exchange" value={asset.exchange} />
          <Divider orientation="vertical" />
          <MetaBlock
            label="1Y Return"
            value={asset.return1Y}
            highlight={asset.return1Y.startsWith('+')}
          />
        </div>
      </div>

      <Button
        variant={"icon"}
        aria-label={isSelected ? "Remove fund" : "Add fund"}
        onClick={() => onToggle?.(asset)}
        disabled={!isSelected && disabled}
        className={clsx(
          "ml-2 transition-all w-10",
          isSelected ? "bg-brand-primary text-white hover:bg-brand-primary/90" : ""
        )}
      >
        {isSelected ?
          <div className="bg-text-success rounded-full p-1"><CheckIcon size={14} color="#ffffff" weight="regular" /></div> : <PlusCircleIcon size={24} color="#6A7070" weight="light" />}
      </Button>
    </div>
  );
}


export default FundCard