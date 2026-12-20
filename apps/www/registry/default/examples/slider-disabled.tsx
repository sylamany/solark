import { Slider, SliderLabel, SliderValue } from "@/registry/default/ui/slider"

export default function SliderDisabled() {
  return (
    <Slider class="w-72" defaultValue={[25, 75]} disabled>
      <div class="flex justify-between">
        <SliderLabel>Working hours</SliderLabel>
        <SliderValue />
      </div>
    </Slider>
  )
}
