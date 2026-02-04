import Chip from "../atoms/Chip";
import Button from "../atoms/Button";
import { CaretDownIcon, CreditCardIcon, X } from "@phosphor-icons/react";
import { AssetCategory, InstrumentType } from "@/data/assets";
import { ASSET_FILTER_HIERARCHY } from "@/data/assets";
import BottomSheet from "../molecules/BottomSheet";
import Typography from "../atoms/Typography";
import { Dispatch, SetStateAction, useState } from "react";

interface FilterProps {
    selectedCategory: AssetCategory | null;
    selectedInstruments: InstrumentType[];
    setSelectedCategory: Dispatch<SetStateAction<AssetCategory | null>>;
    setSelectedInstruments: Dispatch<SetStateAction<InstrumentType[]>>;
}

import { motion, AnimatePresence } from "framer-motion";

function Filter({ selectedCategory, selectedInstruments, setSelectedCategory, setSelectedInstruments }: FilterProps) {
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    const availableInstruments = selectedCategory ? ASSET_FILTER_HIERARCHY[selectedCategory].instrument : [];

    const handleCategoryChange = (category: AssetCategory | null) => {
        if (selectedCategory === category) return;
        setSelectedCategory(category);
        setSelectedInstruments([]);
    };

    const toggleInstrument = (instrument: InstrumentType) => {
        setSelectedInstruments(prev =>
            prev.includes(instrument)
                ? prev.filter(i => i !== instrument)
                : [...prev, instrument]
        );
    };

    return (
        <>
            <div className="mt-4 flex flex-col gap-3 pb-10">
                <div className="flex gap-2 flex-wrap items-center">
                    <AnimatePresence mode="wait" initial={false}>
                        {!selectedCategory ? (
                            <>
                                {(Object.keys(ASSET_FILTER_HIERARCHY) as AssetCategory[]).map((category) => (
                                    <motion.div
                                        key={category}
                                        layout
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                    >
                                        <Chip
                                            className="rounded-full"
                                            variant="default"
                                            onClick={() => handleCategoryChange(category)}
                                        >
                                            {category}
                                        </Chip>
                                    </motion.div>
                                ))}
                            </>
                        ) : (
                            <motion.div
                                key="selected-group"
                                layout
                                className="flex gap-2 flex-wrap items-center"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            >
                                <motion.div layout>
                                    <Chip
                                        className="rounded-full w-[30px] h-[30px] p-0 bg-surface-subtle"
                                        variant="default"
                                        onClick={() => {
                                            setSelectedCategory(null);
                                            setSelectedInstruments([]);
                                        }}
                                    >
                                        <X size={16} />
                                    </Chip>
                                </motion.div>

                                <motion.div layout>
                                    <Chip variant='selected'>
                                        {selectedCategory}
                                    </Chip>
                                </motion.div>

                                <AnimatePresence mode="wait">
                                    {selectedInstruments.length === 0 ? (
                                        <motion.div
                                            key="instruments-trigger"
                                            layout
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                        >
                                            <Chip
                                                className="rounded-full"
                                                onClick={() => setIsSheetOpen(true)}
                                            >
                                                <div className="flex items-center gap-2">
                                                    <CreditCardIcon size={16} /> Instruments
                                                    <CaretDownIcon size={16} />
                                                </div>
                                            </Chip>
                                        </motion.div>
                                    ) : (
                                        <>
                                            {selectedInstruments.map(inst => (
                                                <motion.div
                                                    key={inst}
                                                    layout
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.8 }}
                                                >
                                                    <Chip
                                                        variant="selected"
                                                        onClick={() => toggleInstrument(inst)}
                                                        className="whitespace-nowrap"
                                                    >
                                                        <div className="flex items-center gap-1">
                                                            {inst}
                                                            <X size={12} className="ml-2" />
                                                        </div>
                                                    </Chip>
                                                </motion.div>
                                            ))}
                                            <motion.div layout>
                                                <Chip
                                                    className="rounded-full w-9 h-9 p-0 bg-surface-subtle border-dashed border border-border-subtle"
                                                    onClick={() => setIsSheetOpen(true)}
                                                >
                                                    <Typography size="lg" className="leading-none">+</Typography>
                                                </Chip>
                                            </motion.div>
                                        </>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <BottomSheet
                isOpen={isSheetOpen}
                onClose={() => setIsSheetOpen(false)}
                title={
                    <div className="w-full flex items-center justify-between">
                        <Typography size="lg" weight="medium" className="flex items-center gap-2"> <CreditCardIcon size={24} /> Instruments</Typography>
                        {
                            selectedInstruments.length > 0 && (
                                <Button
                                    variant="text"
                                    size="sm"
                                    onClick={() => {
                                        setIsSheetOpen(false);
                                        setSelectedCategory(null);
                                        setSelectedInstruments([]);
                                    }}
                                >
                                    Clear All
                                </Button>
                            )
                        }
                    </div>
                }
            >
                <div className="flex flex-wrap gap-2">
                    {availableInstruments.map(inst => (
                        <Chip
                            key={inst}
                            variant={selectedInstruments.includes(inst as InstrumentType) ? "selected" : "default"}
                            onClick={() => toggleInstrument(inst as InstrumentType)}
                            className="whitespace-nowrap"
                        >
                            {inst + " +"}
                        </Chip>
                    ))}
                </div>
            </BottomSheet>
        </>
    )
}

export default Filter;