import QtQuick

// Login splash: a box of corner brackets in the middle of a black screen. The corners are in the text colour
// while Plasma starts and turn to the accent when it is ready. KSplash sets stage (1 to 6) and closes the
// splash itself.
Rectangle {
    id: root
    color: "#050505"
    property int stage
    readonly property color frame: stage >= 5 ? "#f2e02a" : "#f4f4f2"
    readonly property int side: Math.round(height * 0.2)
    readonly property int arm: Math.round(side * 0.16)
    readonly property int thick: Math.max(2, Math.round(side * 0.014))

    Item {
        id: box
        anchors.centerIn: parent
        width: root.side
        height: root.side
        // four corners, two bars each
        Rectangle { x: 0; y: 0; width: root.arm; height: root.thick; color: root.frame }
        Rectangle { x: 0; y: 0; width: root.thick; height: root.arm; color: root.frame }
        Rectangle { x: box.width - root.arm; y: 0; width: root.arm; height: root.thick; color: root.frame }
        Rectangle { x: box.width - root.thick; y: 0; width: root.thick; height: root.arm; color: root.frame }
        Rectangle { x: 0; y: box.height - root.thick; width: root.arm; height: root.thick; color: root.frame }
        Rectangle { x: 0; y: box.height - root.arm; width: root.thick; height: root.arm; color: root.frame }
        Rectangle { x: box.width - root.arm; y: box.height - root.thick; width: root.arm; height: root.thick; color: root.frame }
        Rectangle { x: box.width - root.thick; y: box.height - root.arm; width: root.thick; height: root.arm; color: root.frame }
    }

    // one square per start-up stage
    Row {
        anchors.top: box.bottom
        anchors.topMargin: Math.round(root.side * 0.22)
        anchors.horizontalCenter: parent.horizontalCenter
        spacing: Math.round(root.side * 0.04)
        Repeater {
            model: 6
            Rectangle {
                width: Math.round(root.side * 0.035)
                height: width
                color: index < root.stage ? root.frame : "#3c3c3a"
            }
        }
    }
}
