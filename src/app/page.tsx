import Typography from "@/components/atoms/Typography";
import Button from "@/components/atoms/Button";
import Chip from "@/components/atoms/Chip";
import { ProgressBar, ProgressSegment } from "@/components/atoms/ProgressBar";
import Divider from "@/components/atoms/Divider";
import AnimatedTopGradient from "@/components/atoms/AnimatedTopGradient";
import InputField from "@/components/atoms/InputField";

const typographySizes = ["xl", "lg", "md", "sm"] as const;
const typographyWeights = ["regular", "medium"] as const;
const typographyColors = ["primary", "secondary", "tertiary", "success"] as const;

const buttonVariants = ["primary", "secondary", "outline", "text", "danger"] as const;
const buttonSizes = ["lg", "md", "sm"] as const;

const chipVariants = ["default", "selected", "outline"] as const;
const chipSizes = ["lg", "md", "sm"] as const;

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center p-8 sm:p-24 gap-16 bg-surface-subtle">
      <div className="w-full max-w-6xl space-y-16">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary">Design System Showcase</h1>
          <p className="text-text-secondary">Comprehensive overview of atoms and their permutations.</p>
        </div>

        {/* Buttons Section */}
        <section className="space-y-8">
          <div className="border-b border-divider-default pb-4">
            <h2 className="text-3xl font-semibold text-text-primary">Buttons</h2>
            <p className="text-text-secondary mt-1">Interactive elements with various hierarchy levels.</p>
          </div>

          <div className="grid gap-12">
            {buttonSizes.map((size) => (
              <div key={size} className="space-y-4 bg-surface-primary p-6 rounded-2xl shadow-sm border border-border-subtle">
                <h3 className="text-xl font-medium text-text-primary capitalize border-b border-divider-default pb-2">
                  Size: {size.toUpperCase()}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 items-center">
                  {buttonVariants.map((variant) => (
                    <div key={`${size}-${variant}`} className="flex flex-col items-center gap-2">
                      <Button variant={variant} size={size}>
                        {variant}
                      </Button>
                      <span className="text-xs text-text-tertiary font-mono capitalize">{variant}</span>
                    </div>
                  ))}
                  <div className="flex flex-col items-center gap-2">
                    <Button variant="primary" size={size} disabled>
                      Disabled
                    </Button>
                    <span className="text-xs text-text-tertiary font-mono">Disabled</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Chips Section */}
        <section className="space-y-8">
          <div className="border-b border-divider-default pb-4">
            <h2 className="text-3xl font-semibold text-text-primary">Chips</h2>
            <p className="text-text-secondary mt-1">Compact elements for selection or display.</p>
          </div>

          <div className="grid gap-12">
            {chipSizes.map((size) => (
              <div key={size} className="space-y-4 bg-surface-primary p-6 rounded-2xl shadow-sm border border-border-subtle">
                <h3 className="text-xl font-medium text-text-primary capitalize border-b border-divider-default pb-2">
                  Size: {size.toUpperCase()}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
                  {chipVariants.map((variant) => (
                    <div key={`${size}-${variant}`} className="flex flex-col items-center gap-2">
                      <Chip variant={variant} size={size}>
                        {variant} Chip
                      </Chip>
                      <span className="text-xs text-text-tertiary font-mono capitalize">{variant}</span>
                    </div>
                  ))}
                  <div className="flex flex-col items-center gap-2">
                    <Chip variant="default" size={size} disabled>
                      Disabled
                    </Chip>
                    <span className="text-xs text-text-tertiary font-mono">Disabled</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Progress Bar Section */}
        <section className="space-y-8">
          <div className="border-b border-divider-default pb-4">
            <h2 className="text-3xl font-semibold text-text-primary">Progress Bar</h2>
            <p className="text-text-secondary mt-1">Indicators for task completion or loading states.</p>
          </div>

          <div className="bg-surface-primary p-8 rounded-2xl shadow-sm border border-border-subtle space-y-8">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-text-secondary">
                <span>0%</span>
              </div>
              <ProgressBar>
                <ProgressSegment value={0} />
              </ProgressBar>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-text-secondary">
                <span>25%</span>
              </div>
              <ProgressBar>
                <ProgressSegment value={25} />
              </ProgressBar>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-text-secondary">
                <span>50%</span>
              </div>
              <ProgressBar>
                <ProgressSegment value={50} />
              </ProgressBar>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-text-secondary">
                <span>75%</span>
              </div>
              <ProgressBar>
                <ProgressSegment value={75} />
              </ProgressBar>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-text-secondary">
                <span>100%</span>
              </div>
              <ProgressBar>
                <ProgressSegment value={100} />
              </ProgressBar>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-text-secondary">
                <span>Custom Color (Success)</span>
              </div>
              <ProgressBar>
                <ProgressSegment value={60} className="bg-text-success" />
              </ProgressBar>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-text-secondary">
                <span>Multi-Segment</span>
              </div>
              <ProgressBar className="flex">
                <ProgressSegment value={30} className="bg-text-success rounded-l-full" />
                <ProgressSegment value={20} className="bg-brand-teal" />
                <ProgressSegment value={10} className="bg-text-tertiary rounded-r-full" />
              </ProgressBar>
            </div>
          </div>
        </section>

        {/* Divider Section */}
        <section className="space-y-8">
          <div className="border-b border-divider-default pb-4">
            <h2 className="text-3xl font-semibold text-text-primary">Divider</h2>
            <p className="text-text-secondary mt-1">Separators for content grouping.</p>
          </div>

          <div className="bg-surface-primary p-8 rounded-2xl shadow-sm border border-border-subtle space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-text-secondary">Horizontal</h3>
              <div className="flex flex-col gap-4">
                <div className="bg-surface-subtle p-4 rounded text-center text-text-tertiary">Content A</div>
                <Divider />
                <div className="bg-surface-subtle p-4 rounded text-center text-text-tertiary">Content B</div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-medium text-text-secondary">Vertical (h-16 container)</h3>
              <div className="flex h-16 items-center justify-center gap-8 bg-surface-subtle rounded p-4">
                <span className="text-text-tertiary">Left</span>
                <Divider orientation="vertical" />
                <span className="text-text-tertiary">Center</span>
                <Divider orientation="vertical" />
                <span className="text-text-tertiary">Right</span>
              </div>
            </div>
          </div>
        </section>

        {/* Animated Gradient Section */}
        <section className="space-y-8">
          <div className="border-b border-divider-default pb-4">
            <h2 className="text-3xl font-semibold text-text-primary">Animated Gradient</h2>
            <p className="text-text-secondary mt-1">Background decoration for top-level containers.</p>
          </div>

          <div className="bg-surface-primary p-0 rounded-2xl shadow-sm border border-border-subtle overflow-hidden">
            <AnimatedTopGradient>
              <div className="p-8 space-y-4">
                <h3 className="text-lg font-medium text-text-primary">Container with Gradient</h3>
                <p className="text-text-secondary">
                  The gradient overlay sits at the top of this container, providing a subtle visual cue.
                  It animates horizontally and fades vertically.
                </p>
                <p className="text-text-secondary">
                  The gradient overlay sits at the top of this container, providing a subtle visual cue.
                  It animates horizontally and fades vertically.
                </p>
                <p className="text-text-secondary">
                  The gradient overlay sits at the top of this container, providing a subtle visual cue.
                  It animates horizontally and fades vertically.
                </p>
                <p className="text-text-secondary">
                  The gradient overlay sits at the top of this container, providing a subtle visual cue.
                  It animates horizontally and fades vertically.
                </p>
              </div>
            </AnimatedTopGradient>
          </div>
        </section>

        {/* Input Field Section */}
        <section className="space-y-8">
          <div className="border-b border-divider-default pb-4">
            <h2 className="text-3xl font-semibold text-text-primary">Input Field</h2>
            <p className="text-text-secondary mt-1">Form inputs with labels, validation, and icons.</p>
          </div>

          <div className="bg-surface-primary p-8 rounded-2xl shadow-sm border border-border-subtle grid grid-cols-1 md:grid-cols-2 gap-8">
            <InputField
              label="Default Input"
              placeholder="Enter text..."
            />

            <InputField
              label="With Helper Text"
              placeholder="Enter email"
              helperText="We'll never share your email."
            />

            <InputField
              label="Error State"
              placeholder="Invalid input"
              defaultValue="Wrong value"
              error="This field is required"
            />

            <InputField
              label="Disabled State"
              placeholder="Cannot type here"
              disabled
            />

            <InputField
              label="With Start Icon"
              placeholder="Search..."
              startIcon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            />

            <InputField
              label="With End Icon"
              placeholder="Password"
              type="password"
              endIcon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            />
          </div>
        </section>

        {/* Typography Section */}
        <section className="space-y-8">
          <div className="">
            <h2 className="text-3xl font-semibold text-text-primary">Typography</h2>
            <p className="pb-4 text-text-secondary mt-1">Font scales, weights, and color applications.</p>
            <Divider />
          </div>

          <div className="grid gap-8">
            {typographySizes.map((size) => (
              <div key={size} className="bg-surface-primary p-6 rounded-2xl shadow-sm border border-border-subtle">
                <div className="border-b border-divider-default pb-2 mb-6">
                  <h3 className="text-xl font-semibold text-text-primary capitalize">Size: {size.toUpperCase()}</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {typographyWeights.map((weight) => (
                    <div key={`${size}-${weight}`} className="space-y-4">
                      <h4 className="text-sm font-mono text-text-tertiary uppercase tracking-wider mb-2">Weight: {weight}</h4>
                      <div className="flex flex-col gap-3">
                        {typographyColors.map((color) => (
                          <div key={`${size}-${weight}-${color}`} className="flex items-center justify-between p-3 hover:bg-surface-subtle rounded-md transition-colors border border-transparent hover:border-border-subtle">
                            <Typography size={size} weight={weight} color={color}>
                              The quick brown fox
                            </Typography>
                            <span className="text-xs text-text-tertiary font-mono hidden sm:inline-block capitalize bg-surface-subtle px-2 py-1 rounded">
                              {color}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
