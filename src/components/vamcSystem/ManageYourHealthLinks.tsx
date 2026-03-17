import { VamcEhrSystem } from '@/types/drupal/vamcEhr'
import clsx from 'clsx'

interface ManageYourHealthLinksProps {
  vamcEhrSystem: VamcEhrSystem
}

// All facility page health tool links now point to VA.gov unconditionally.
// The old pattern conditionally routed Cerner facilities to
// patientportal.myhealth.va.gov — that is no longer needed.
// Oracle Health users will see informational banners on the destination
// tool pages explaining everything is in one place on VA.gov.
export function ManageYourHealthLinks({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  vamcEhrSystem,
}: ManageYourHealthLinksProps) {
  function getTopTaskUrl(path: string) {
    return `/health-care/${path}`
  }

  const renderIcon = (icon: string) => (
    <va-icon
      class="vads-u-color--link-default vads-facility-hub-cta-circle vads-u-margin-right--1"
      size="3"
      icon={icon}
    />
  )

  const baseItemClasses =
    'vads-facility-hub-cta vads-u-margin--0 vads-u-align-items--center vads-u-border-top--1px vads-u-border-color--primary-alt-light'
  const normalItemClasses = clsx(baseItemClasses, 'vads-u-display--flex')
  const mobileOnlyItemClasses = clsx(
    baseItemClasses,
    'vads-u-display--flex tablet:vads-u-display--none'
  )
  const desktopOnlyItemClasses = clsx(
    baseItemClasses,
    'vads-u-display--none tablet:vads-u-display--flex'
  )

  // Let's use border util classes instead
  return (
    <div className="vads-u-display--flex tablet:vads-u-flex-direction--row vads-u-flex-direction--column">
      <div className="vads-u-margin-right--0 tablet:vads-u-margin-right--3">
        <p className={normalItemClasses}>
          {renderIcon('pill')}
          <va-link
            href={getTopTaskUrl('refill-track-prescriptions/')}
            text="Refill and track your prescriptions"
          />
        </p>
        <p className={normalItemClasses}>
          {renderIcon('forum')}
          <va-link
            href={getTopTaskUrl('secure-messaging/')}
            text="Send a secure message to your health care team"
          />
        </p>
        <p className={normalItemClasses}>
          {renderIcon('event_available')}
          <va-link
            href={getTopTaskUrl('schedule-view-va-appointments/')}
            text="Schedule and manage health appointments"
          />
        </p>
        <p
          className={clsx(desktopOnlyItemClasses, 'vads-u-border-bottom--1px')}
        >
          {renderIcon('chat')}
          <va-link
            href="https://mobile.va.gov/app/va-health-chat"
            text="Download VA Health Chat"
          />
        </p>
      </div>
      <div>
        <p className={normalItemClasses}>
          {renderIcon('note_add')}
          <va-link
            href={getTopTaskUrl('get-medical-records/')}
            text="Download your VA medical records (Blue Button)"
          />
        </p>
        <p className={normalItemClasses}>
          {renderIcon('assignment')}
          <va-link
            href={getTopTaskUrl('view-test-and-lab-results/')}
            text="View your lab and test results"
          />
        </p>
        <p className={normalItemClasses}>
          {renderIcon('hearing_disabled')}
          <va-link
            href="/health-care/order-hearing-aid-batteries-and-accessories/"
            text="Order hearing aid batteries and accessories"
          />
        </p>
        <p className={mobileOnlyItemClasses}>
          {renderIcon('chat')}
          <va-link
            href="https://mobile.va.gov/app/va-health-chat"
            text="Download VA Health Chat"
          />
        </p>
        <p className={clsx(normalItemClasses, 'vads-u-border-bottom--1px')}>
          {renderIcon('phone')}
          <va-link
            href="https://www.va.gov/health/connect-to-va-care/index.asp"
            text="Connect to VA care"
          />
        </p>
      </div>
    </div>
  )
}
