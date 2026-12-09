import { Dumbbell, House, Leaf, ShoppingBag, User } from 'lucide-react'

/** Decorative illustration of the app home screen, built to the app's design system. */
export function PhoneMock() {
  const icon = { size: 22, strokeWidth: 1.75, 'aria-hidden': true } as const
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-screen">
        <span className="phone-island" />
        <p className="phone-label">Ready to move?</p>
        <p className="phone-title">Welcome back</p>
        <span className="phone-bar" />

        <div className="phone-hero">
          <p className="phone-label">Sessions left</p>
          <span className="phone-count">5</span>
          <div className="phone-btn">Book a session</div>
        </div>

        <div className="phone-tiles">
          <div className="phone-tile">
            <Dumbbell {...icon} /> Coaching
          </div>
          <div className="phone-tile">
            <Leaf {...icon} /> Recovery
          </div>
          <div className="phone-tile">
            <ShoppingBag {...icon} /> Store
          </div>
        </div>

        <div className="phone-tabs">
          <div className="phone-tab active">
            <House {...icon} size={20} /> Home
          </div>
          <div className="phone-tab">
            <Dumbbell {...icon} size={20} /> Coaches
          </div>
          <div className="phone-tab">
            <ShoppingBag {...icon} size={20} /> Store
          </div>
          <div className="phone-tab">
            <User {...icon} size={20} /> Profile
          </div>
        </div>
      </div>
    </div>
  )
}
