import { Slider, SliderLabel, SliderValue } from "@/registry/default/ui/slider"

export default function SliderDemo() {
  return (
    <div class="flex w-72 flex-col gap-8">
      <Slider defaultValue={[50]}>
        <div class="flex justify-between">
          <SliderLabel>Volume</SliderLabel>
          <SliderValue />
        </div>
      </Slider>
      <Slider defaultValue={[200, 800]} min={0} max={1000} step={10}>
        <div class="flex justify-between">
          <SliderLabel>Price</SliderLabel>
          <SliderValue />
        </div>
      </Slider>
    </div>
  )
}
