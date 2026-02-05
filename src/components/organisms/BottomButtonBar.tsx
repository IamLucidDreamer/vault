import Button from "../atoms/Button";
import { ProgressBar } from "../atoms/ProgressBar";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import AnimatedText from "../atoms/AnimatedText";

function BottomButtonBar({ selectedAssets }: { selectedAssets: any[] }) {
    const router = useRouter();

    const handleContinue = () => {
        router.push('/allocation');
    };
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
                hidden: { y: "100%" },
                visible: {
                    y: 0,
                    transition: {
                        type: "spring", stiffness: 300, damping: 30,
                        when: "beforeChildren",
                        staggerChildren: 0.1
                    }
                }
            }}
            className="fixed bottom-0 left-0 right-0 bg-surface-subtle pb-5 z-50"
        >
            <ProgressBar className='rounded-none mb-5'>
                <motion.div
                    className="h-full bg-brand-primary"
                    variants={{
                        hidden: { width: 0 },
                        visible: { width: "20%", transition: { duration: 0.5, ease: "easeOut" } }
                    }}
                />
            </ProgressBar>
            <Button
                className="w-1/2 justify-between float-right mr-10"
                size="lg"
                onClick={handleContinue}
            >
                <span>View Assets</span>
                <div className="flex items-center gap-2">
                    <span className="bg-white h-5 w-5 flex items-center justify-center rounded-full text-text-primary text-sm relative overflow-hidden">
                        <AnimatedText>{selectedAssets.length}</AnimatedText>
                    </span>
                </div>
            </Button>
        </motion.div>
    )
}

export default BottomButtonBar;