import { useState } from "react";
import { motion, Reorder, AnimatePresence } from "framer-motion";

const App = () => {
    const [items, setItems] = useState([1, 2, 3, 4]);
    const [showBox, setShowBox] = useState(true);

    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-6 gap-10 bg-slate-900 text-white">
            <h1 className="text-4xl font-bold text-amber-400 text-center">
                Framer Motion Playground
            </h1>

            <div className="flex flex-wrap justify-center gap-10">
                {/* Reorderable List */}
                <section className="w-64 flex flex-col items-center gap-4">
                    <h2 className="text-xl font-semibold text-blue-300">Reorderable List</h2>

                    <Reorder.Group axis="y" values={items} onReorder={setItems} className="flex flex-col gap-2 w-full">
                        {items.map((item) => (
                            <Reorder.Item
                                key={item}
                                value={item}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ layout: { duration: 0.2 } }}
                                className="p-3 rounded-lg border border-slate-700 bg-slate-800 text-center font-medium cursor-grab"
                            >
                                Item {item}
                            </Reorder.Item>
                        ))}
                    </Reorder.Group>
                </section>

                {/* Draggable Animated Box */}
                <section className="w-64 flex flex-col items-center gap-4">
                    <h2 className="text-xl font-semibold text-blue-300">Draggable Box</h2>

                    <motion.div
                        drag
                        dragSnapToOrigin
                        animate={{ rotate: 360 }}
                        whileHover={{ scale: 0.6, rotate: 5 }}
                        whileDrag={{ backgroundColor: "#22d3ee" }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                        dragTransition={{ bounceStiffness: 600, bounceDamping: 10 }}
                        className="w-40 h-40 rounded-xl shadow-xl cursor-grab bg-amber-500 active:cursor-grabbing"
                    />
                </section>

                {/* AnimatePresence Example */}
                <section className="w-64 flex flex-col items-center gap-4">
                    <h2 className="text-xl font-semibold text-blue-300">AnimatePresence</h2>

                    <button
                        onClick={() => setShowBox((prev) => !prev)}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md"
                    >
                        {showBox ? "Hide" : "Show"} Box
                    </button>

                    <div className="flex items-center justify-center">
                        <AnimatePresence>
                            {showBox && (
                                <motion.div
                                    key="box"
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -50 }}
                                    transition={{ duration: 0.4 }}
                                    className="w-24 h-24 rounded-lg bg-emerald-500 shadow-lg"
                                />
                            )}
                        </AnimatePresence>
                    </div>
                </section>

                {/* Variants Example */}
                <section className="w-64 flex flex-col items-center gap-4">
                    <h2 className="text-xl font-semibold text-blue-300">Variants</h2>

                    <motion.div
                        className="flex gap-2"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0, scale: 0.8 },
                            visible: {
                                opacity: 1,
                                scale: 1,
                                transition: { staggerChildren: 0.2 },
                            }
                        }}
                    >
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                                className="w-10 h-10 rounded-md bg-pink-500"
                            />
                        ))}
                    </motion.div>
                </section>
            </div>
        </main>
    );
};

export default App;