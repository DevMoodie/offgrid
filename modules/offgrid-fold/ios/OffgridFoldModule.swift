// Where a folding iPhone's fold crosses the window (iOS 27.1+), as a transparent view that fills the window and
// reports it. UIKit's reserved regions, not the hinge angle: the angle is for input, the regions are for layout.
import ExpoModulesCore
import UIKit

public class OffgridFoldModule: Module {
  public func definition() -> ModuleDefinition {
    Name("OffgridFold")

    View(FoldView.self) {
      Events("onFold")
    }
  }
}

final class FoldView: ExpoView {
  let onFold = EventDispatcher()
  private var last: [String: Double]?

  override func layoutSubviews() {
    super.layoutSubviews()
    guard #available(iOS 27.1, *) else { return }
    // Reading the regions here makes UIKit call layoutSubviews again whenever they change. The inactive ones count
    // too: the phone lying flat still has its fold in the same place.
    let region = reservedRegions(kind: .division, options: .includeInactive).first
    let fold: [String: Double]? = region.map {
      [
        "x": $0.frame.minX, "y": $0.frame.minY, "width": $0.frame.width, "height": $0.frame.height,
        "active": $0.isActive ? 1 : 0,
      ]
    }
    // No fold until told otherwise: a phone without one never reports.
    if fold == last { return }
    last = fold
    let body: Any = fold ?? NSNull()
    onFold(["fold": body])
  }
}
