// Where a folding Android phone's hinge crosses the window (Galaxy Z Fold, Pixel Fold), from Jetpack WindowManager.
// The same view and event as iOS; a phone without a hinge never reports.
package expo.modules.offgridfold

import android.content.Context
import androidx.window.layout.FoldingFeature
import androidx.window.layout.WindowInfoTracker
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch

class OffgridFoldModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("OffgridFold")

    View(FoldView::class) {
      Events("onFold")
    }
  }
}

class FoldView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  private val onFold by EventDispatcher<Map<String, Any?>>()
  private var job: Job? = null
  private var last: Map<String, Double>? = null

  override fun onAttachedToWindow() {
    super.onAttachedToWindow()
    val activity = appContext.currentActivity ?: return
    job = CoroutineScope(Dispatchers.Main.immediate).launch {
      WindowInfoTracker.getOrCreate(activity).windowLayoutInfo(activity).collect { info ->
        val density = resources.displayMetrics.density.toDouble()
        val fold = info.displayFeatures.filterIsInstance<FoldingFeature>().firstOrNull()?.let {
          mapOf(
            "x" to it.bounds.left / density,
            "y" to it.bounds.top / density,
            "width" to it.bounds.width() / density,
            "height" to it.bounds.height() / density,
            "active" to if (it.state == FoldingFeature.State.HALF_OPENED) 1.0 else 0.0,
          )
        }
        if (fold != last) {
          last = fold
          onFold(mapOf("fold" to fold))
        }
      }
    }
  }

  override fun onDetachedFromWindow() {
    super.onDetachedFromWindow()
    job?.cancel()
  }
}
