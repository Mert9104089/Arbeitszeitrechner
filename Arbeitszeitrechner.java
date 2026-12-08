import javax.swing.*;
import java.awt.*;

public class Arbeitszeitrechner {

    // "HH:MM" -> [stunden, minuten], Müll wird zu 0 (wie isNaN im JS)
    static int[] zerlege(String zeit) {
        String[] teile = zeit.split(":");
        int stunden = 0;
        int minuten = 0;
        try { stunden = Integer.parseInt(teile[0].trim()); } catch (Exception e) { }
        try { minuten = Integer.parseInt(teile[1].trim()); } catch (Exception e) { }
        return new int[] { stunden, minuten };
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Arbeitszeitrechner");
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setLayout(new GridLayout(0, 2, 5, 5));

        JTextField sollFeld = new JTextField("7:48");
        JTextField einFeld = new JTextField("8:00");
        JTextField mehrFeld = new JTextField("0:00");
        JComboBox<String> plusMinBox = new JComboBox<>(new String[] { "-", "auf", "abb" });
        JCheckBox minderjaehrigBox = new JCheckBox("Minderjährig");
        JCheckBox mjUesBox = new JCheckBox("12 Min Ü");
        JButton button = new JButton("Berechnen");
        JTextField gehFeld = new JTextField();
        gehFeld.setEditable(false);

        mjUesBox.setVisible(false); // wie collapse() im JS
        minderjaehrigBox.addActionListener(e -> {
            mjUesBox.setVisible(minderjaehrigBox.isSelected());
            frame.pack();
        });

        frame.add(new JLabel("Sollzeit (HH:MM):"));
        frame.add(sollFeld);
        frame.add(new JLabel("Kommzeit (HH:MM):"));
        frame.add(einFeld);
        frame.add(new JLabel("Mehrzeit (HH:MM):"));
        frame.add(mehrFeld);
        frame.add(new JLabel("Auf-/Abbauen:"));
        frame.add(plusMinBox);
        frame.add(minderjaehrigBox);
        frame.add(mjUesBox);
        frame.add(button);
        frame.add(gehFeld);

        button.addActionListener(e -> {
            boolean minderjaehrig = minderjaehrigBox.isSelected();
            boolean mjZwoelfUes = mjUesBox.isSelected();

            int[] soll = zerlege(sollFeld.getText());
            int[] ein = zerlege(einFeld.getText());
            int[] mehr = zerlege(mehrFeld.getText());

            int minStunden = soll[0];
            int minMinuten = soll[1];
            int stundenUeber = mehr[0];
            int minutenUeber = mehr[1];
            String plusMin = (String) plusMinBox.getSelectedItem();

            int ausStunden = ein[0] + minStunden;
            int ausMinuten = ein[1] + minMinuten;

            if (minderjaehrig && mjZwoelfUes) {
                ausMinuten += 12;
            }

            if (plusMin.equals("abb")) {
                ausMinuten -= minutenUeber;
                ausStunden -= stundenUeber;
                stundenUeber *= -1;
                minutenUeber *= -1;
            }

            if (plusMin.equals("auf")) {
                ausMinuten += minutenUeber;
                ausStunden += stundenUeber;
            }

            // Pausen
            if (minderjaehrig && minStunden > 6) {
                ausStunden += 1;
            } else if (minStunden + stundenUeber > 9) {
                ausMinuten += 45;
            } else if (minStunden + stundenUeber > 6) {
                ausMinuten += 30;
            }

            // Aufräumen
            while (ausMinuten >= 60) { ausMinuten -= 60; ausStunden += 1; }
            while (ausMinuten < 0)   { ausMinuten += 60; ausStunden -= 1; }
            while (ausStunden >= 24) { ausStunden -= 24; }
            while (ausStunden < 0)   { ausStunden += 24; }

            gehFeld.setText(String.format("%d:%02d", ausStunden, ausMinuten));
        });

        frame.pack();
        frame.setLocationRelativeTo(null);
        frame.setVisible(true);
    }
}
