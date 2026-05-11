import React from "react";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { Modal, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import { Text, Button} from "react-native-paper";
import { colors } from "../../styles/colors";
import framework from "../../styles/framework";
import { WarningProps } from "./types";
import Variables from "../../styles/variables";

const Warning: React.FC<WarningProps> = ({ onClose, warning }) => {
  return (
    <Modal visible transparent animationType="slide">
      <TouchableOpacity
        activeOpacity={1}
        onPress={onClose}
        style={[framework.bgOverlay, framework.flexOne, framework.p5, framework.justifyCenter]}
      >
        <TouchableWithoutFeedback >
          <View style={[framework.bgCard, framework.p5, framework.roundedLg, framework.gap4]}>

            <View style={[framework.pb3, framework.flexRow, framework.alignCenter, framework.gap3, framework.borderBottom1, framework.borderBottomPrimary]}>
              <Icon name="alert" size={40} color={colors.warning} />
              <Text style={[framework.fontBold, framework.textXl, framework.textPrimary]}>Warning</Text>
            </View>

            <Text style={[framework.lineHeightSm, framework.textBase, framework.textMuted]}>{warning.message}</Text>

            <View style={[framework.flexRow, framework.gap3]}>
              <Button onPress={onClose} style={[framework.flexOne]} textColor={Variables.text}
              >
                {warning.btn1}
              </Button>

              <Button onPress={() => { warning.handleBtn2(); onClose(); }} buttonColor={colors.danger} textColor={Variables.textMuted} style={[framework.flexOne]}>
                {warning.btn2}
              </Button>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
    </Modal>
  );
};

export default Warning;